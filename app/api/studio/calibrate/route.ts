import { NextResponse } from "next/server";
import { admin, pinOk } from "@/lib/supabase";
import { meters, readinessIndex } from "@/lib/results";
import type { Attempt } from "@/lib/types";

/**
 * Calibration: every learner who shares scores, as an anonymous device (the first 8 characters of its random id), with
 * their four meters and readiness index from the last 10,000 shared attempts. Studio PIN required.
 */
export async function GET(req: Request) {
  if (!pinOk(req.headers.get("x-studio-pin"))) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
  const db = admin();
  if (!db) return NextResponse.json({ error: "Supabase isn't set up yet" }, { status: 503 });
  // A database from before the kind column: read without it.
  const withKind = await db.from("attempts").select("device_id,lesson_id,segment_id,scores,flags,kind,created_at").order("created_at", { ascending: false }).limit(10000);
  const res = withKind.error && /kind/.test(withKind.error.message) ? await db.from("attempts").select("device_id,lesson_id,segment_id,scores,flags,created_at").order("created_at", { ascending: false }).limit(10000) : withKind;
  if (res.error) return NextResponse.json({ error: res.error.message }, { status: 500 });
  const by = new Map<string, Attempt[]>();
  for (const r of (res.data || []) as unknown as { device_id: string; lesson_id: string; segment_id: string; scores: Attempt["scores"]; flags: Attempt["flags"]; kind?: string | null; created_at: string }[]) {
    const a: Attempt = { lessonId: r.lesson_id, segmentId: r.segment_id, at: r.created_at, target: "", heard: "", matched: null, street: false, scores: { ...r.scores, rhythm: r.scores.rhythm ?? null }, timing: { ms: 0, wordsPerSec: 0, pauses: 0 }, flags: r.flags || [], words: [], engine: "device", ...(r.kind ? { kind: r.kind as Attempt["kind"] } : {}) };
    by.set(r.device_id, [...(by.get(r.device_id) || []), a]);
  }
  const rows = [...by.entries()].map(([device, xs]) => {
    const m = meters(xs);
    return { device: device.slice(0, 8), meters: m, index: readinessIndex(m), attempts: xs.length };
  });
  return NextResponse.json({ rows: rows.sort((a, b) => b.attempts - a.attempts).slice(0, 200) });
}
