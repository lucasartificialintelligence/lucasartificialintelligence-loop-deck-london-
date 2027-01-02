import { NextResponse } from "next/server";
import { admin } from "@/lib/supabase";

/**
 * A learner who turned on "share my scores" sends the numbers of one attempt: scores, timing and the habits flagged.
 * Never audio, never the words they said, never a name. Dropped quietly when Supabase isn't set up.
 */
export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as { device?: string; lessonId?: string; segmentId?: string; scores?: unknown; timing?: unknown; flags?: { tag: string }[]; kind?: string } | null;
  const uuid = /^[0-9a-f-]{36}$/i;
  if (!b || !uuid.test(String(b.device)) || !/^[a-z0-9-]{1,20}$/i.test(String(b.lessonId)) || !/^[a-z0-9.-]{1,30}$/i.test(String(b.segmentId))) return NextResponse.json({ error: "Bad attempt" }, { status: 400 });
  const db = admin();
  if (!db) return NextResponse.json({ ok: true, stored: false });
  const flags = Array.isArray(b.flags) ? b.flags.slice(0, 6).map((f) => ({ tag: String(f.tag).slice(0, 20) })) : [];
  const kind = typeof b.kind === "string" && /^[a-z-]{1,20}$/.test(b.kind) ? b.kind : null;
  // 2 Jan 2027 (review #22): numbers only, whatever is sent: no words can ride along in scores or timing.
  const nums = (o: unknown) => (o && typeof o === "object" ? Object.fromEntries(Object.entries(o as Record<string, unknown>).slice(0, 12).filter(([k, v]) => /^[a-z]{1,20}$/i.test(k) && (v === null || (typeof v === "number" && Number.isFinite(v))))) : {});
  const row = { device_id: b.device, lesson_id: b.lessonId, segment_id: b.segmentId, scores: nums(b.scores), timing: nums(b.timing), flags };
  const first = await db.from("attempts").insert({ ...row, kind });
  // A database from before the kind column: store without it.
  const { error } = first.error && /kind/.test(first.error.message) ? await db.from("attempts").insert(row) : first;
  return NextResponse.json({ ok: !error, stored: !error });
}
