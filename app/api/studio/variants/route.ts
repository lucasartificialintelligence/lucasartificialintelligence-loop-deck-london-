import { NextResponse } from "next/server";
import { pinCheck } from "@/lib/supabase";
import { TAG_ES } from "@/lib/tags-es";
import type { Tag } from "@/lib/types";
import { PAID_OFF, paidOn } from "@/lib/paid";

/**
 * More mistakes for Diego on one prompt, drafted with Claude (ANTHROPIC_API_KEY): real Spanish-speaker slips, each with
 * the Guide's fix in Spanish and the habit it shows. Studio PIN required. Returned for review; nothing is saved.
 */
export async function POST(req: Request) {
  if (!pinCheck(req)) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
  if (!paidOn()) return NextResponse.json({ error: PAID_OFF }, { status: 503 });
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return NextResponse.json({ error: "Add ANTHROPIC_API_KEY in Vercel to draft variants." }, { status: 503 });
  const body = (await req.json().catch(() => null)) as { answer?: string; es?: string; tags?: string[]; have?: string[] } | null;
  const answer = String(body?.answer || "").slice(0, 300);
  if (!answer) return NextResponse.json({ error: "Pick a prompt" }, { status: 400 });
  const tags = Object.keys(TAG_ES);
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5",
      max_tokens: 1500,
      system: `You write mistakes for Diego, a Spanish-speaking learner in an audio English course. Output ONLY a JSON array of 3 objects {"said","fix","tag"}: "said" is the English sentence as Diego says it, with ONE real Spanish-speaker error (written as it sounds, e.g. "espeak", "I have 25 years", "he want"); "fix" is the Guide's correction in Spanish, kind and short, ending with the right English; "tag" is one of: ${tags.join(", ")}. Different habits from each other and from those already used.`,
      messages: [{ role: "user", content: `Correct sentence: "${answer}"\nSpanish cue: "${String(body?.es || "").slice(0, 300)}"\nHabits this prompt practises: ${(body?.tags || []).join(", ") || "any"}\nMistakes already written: ${(body?.have || []).join(" | ") || "none"}` }],
    }),
  });
  if (!r.ok) return NextResponse.json({ error: `The variants didn't come back (${r.status}).` }, { status: 502 });
  const j = (await r.json()) as { content?: { type: string; text?: string }[] };
  const text = (j.content || []).filter((c) => c.type === "text").map((c) => c.text || "").join("");
  let arr: unknown = null;
  try {
    arr = JSON.parse(text.slice(text.indexOf("["), text.lastIndexOf("]") + 1));
  } catch {
    arr = null;
  }
  const out = (Array.isArray(arr) ? arr : [])
    .filter((m): m is { said: string; fix: string; tag?: string } => !!m && typeof m === "object" && typeof (m as { said?: unknown }).said === "string" && typeof (m as { fix?: unknown }).fix === "string")
    .map((m) => ({ said: m.said.slice(0, 200), fix: m.fix.slice(0, 300), ...(m.tag && tags.includes(m.tag) ? { tag: m.tag as Tag } : {}) }))
    .slice(0, 3);
  return out.length ? NextResponse.json({ mistakes: out }) : NextResponse.json({ error: "No usable variants came back. Try again." }, { status: 422 });
}
