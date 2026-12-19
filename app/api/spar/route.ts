import { NextResponse } from "next/server";
import { checkSpar, mateMessages, mateSystem, MAX_TURNS } from "@/lib/mate";
import { jsonOf } from "@/lib/draft";
import { isKeyFormat } from "@/lib/licence";
import { debit, paymentsOn, refund } from "@/lib/licence-server";
import { PAID_OFF, paidOn } from "@/lib/paid";

export const maxDuration = 60;

// A rough brake per server instance: 120 replies an hour from one address. Not a guarantee; the key's own limits are.
const seen = new Map<string, number[]>();
function tooMany(ip: string): boolean {
  const now = Date.now();
  const recent = (seen.get(ip) || []).filter((t) => now - t < 3_600_000);
  recent.push(now);
  seen.set(ip, recent);
  if (seen.size > 5000) seen.clear();
  return recent.length > 120;
}

/**
 * One London Mate reply. Receives only the scene and the text of the conversation; stores nothing, logs nothing.
 * Off unless ANTHROPIC_API_KEY is set and MATE_ON is "1".
 */
export async function POST(req: Request) {
  if (!paidOn()) return NextResponse.json({ error: PAID_OFF }, { status: 503 });
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key || process.env.MATE_ON !== "1") return NextResponse.json({ error: "London Mate isn't switched on yet." }, { status: 503 });
  if (tooMany(req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "?")) return NextResponse.json({ error: "Too many in a short time. Try again in a while." }, { status: 429 });
  const checked = checkSpar(await req.json().catch(() => null));
  if ("error" in checked) return NextResponse.json({ error: checked.error }, { status: 400 });
  const mine = checked.turns.filter((t) => t.who === "me").length;
  // Metered (19 Dec): with payments on, each reply costs one credit, taken before the AI is called (atomically, from a
  // device on the key) and given back if the call fails. No credits: 402, and the page offers the free scripted scenes.
  const metered = paymentsOn();
  const lic = req.headers.get("x-licence-key") || "";
  const dev = req.headers.get("x-device") || "";
  let left: number | null = null;
  if (metered) {
    if (!isKeyFormat(lic) || !dev) return NextResponse.json({ error: "NO_CREDITS", fallback: "scripted" }, { status: 402 });
    left = await debit(lic, dev, 1);
    if (left === null) return NextResponse.json({ error: "NO_CREDITS", fallback: "scripted" }, { status: 402 });
  }
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5", max_tokens: 400, system: mateSystem(checked.scene) + (mine >= MAX_TURNS ? "\nThis is the last turn: say goodbye and set done to true." : ""), messages: mateMessages(checked.turns) }),
  }).catch(() => null);
  if (!r || !r.ok) {
    if (metered) await refund(lic, 1);
    return NextResponse.json({ error: `No reply (${r?.status ?? "network"}).` }, { status: 502 });
  }
  const j = (await r.json()) as { content?: { type: string; text?: string }[] };
  const text = (j.content || []).filter((c) => c.type === "text").map((c) => c.text || "").join("");
  const out = jsonOf(text) as { reply?: string; meaningEs?: string; tipEs?: string; bridgeEs?: string; stretchEs?: string; stage?: string; done?: boolean } | null;
  const reply = (out?.reply || text).trim().slice(0, 400);
  const cut = (x: string | undefined, n: number) => (x || "").trim().slice(0, n);
  return NextResponse.json({ reply, meaningEs: cut(out?.meaningEs, 300), tipEs: cut(out?.tipEs, 200), bridgeEs: cut(out?.bridgeEs, 250), stretchEs: cut(out?.stretchEs, 200), stage: out?.stage || "", done: !!out?.done || mine >= MAX_TURNS, ...(metered ? { credits: left } : {}) });
}

/** Whether it's switched on, for the page. */
export async function GET() {
  return NextResponse.json({ on: paidOn() && !!process.env.ANTHROPIC_API_KEY && process.env.MATE_ON === "1", metered: paymentsOn() });
}
