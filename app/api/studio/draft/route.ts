import { NextResponse } from "next/server";
import { pinCheck } from "@/lib/supabase";
import { ALL_OUTLINES } from "@/content/curriculum";
import { DRAFT_SYSTEM, draftUser, jsonOf } from "@/lib/draft";
import { checkLesson } from "@/lib/validate";
import { PAID_OFF, paidOn } from "@/lib/paid";

export const maxDuration = 300;

/**
 * Draft a lesson for a module with Claude (ANTHROPIC_API_KEY). Studio PIN required. Returns the lesson JSON for the
 * editor, checked; never saves or publishes it.
 */
export async function POST(req: Request) {
  if (!pinCheck(req)) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
  if (!paidOn()) return NextResponse.json({ error: PAID_OFF }, { status: 503 });
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return NextResponse.json({ error: "Add ANTHROPIC_API_KEY in Vercel to draft lessons." }, { status: 503 });
  const body = (await req.json().catch(() => null)) as { module?: number } | null;
  const m = ALL_OUTLINES.find((c) => c.n === Number(body?.module));
  if (!m) return NextResponse.json({ error: "Pick a module" }, { status: 400 });
  const id = `l${String(m.n).padStart(2, "0")}`;
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5", max_tokens: 16000, system: DRAFT_SYSTEM, messages: [{ role: "user", content: draftUser(m, id) }] }),
  });
  if (!r.ok) return NextResponse.json({ error: `The draft didn't come back (${r.status}).` }, { status: 502 });
  const j = (await r.json()) as { content?: { type: string; text?: string }[] };
  const text = (j.content || []).filter((c) => c.type === "text").map((c) => c.text || "").join("");
  const checked = checkLesson({ ...((jsonOf(text) as object) || {}), id, module: m.n });
  if ("error" in checked) return NextResponse.json({ error: `The draft needs fixing: ${checked.error}`, raw: text.slice(0, 20000) }, { status: 422 });
  return NextResponse.json({ lesson: checked.lesson });
}
