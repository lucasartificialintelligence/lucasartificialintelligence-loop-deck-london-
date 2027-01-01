import { NextResponse } from "next/server";
import { admin } from "@/lib/supabase";
import { scrub } from "@/lib/scrub";

/**
 * "Reportar un problema": what the learner writes (up to 1,000 characters) with where it happened (lesson, part, last
 * score, browser family). Read in the studio. Nothing else about the learner.
 */
export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as { text?: string; lessonId?: string; segmentId?: string; score?: number; browser?: string } | null;
  const text = scrub(String(b?.text || "").trim().slice(0, 1000));
  if (!text) return NextResponse.json({ error: "Escribe qué pasó" }, { status: 400 });
  const lessonId = /^[a-z0-9-]{1,20}$/.test(String(b?.lessonId)) ? b!.lessonId : null;
  const segmentId = /^[a-z0-9.-]{1,30}$/i.test(String(b?.segmentId)) ? b!.segmentId : null;
  const browser = /^[a-z-]{2,30}$/.test(String(b?.browser)) ? b!.browser : null;
  const db = admin();
  if (!db) return NextResponse.json({ ok: true, stored: false });
  const { error } = await db.from("reports").insert({ text, lesson_id: lessonId, segment_id: segmentId, score: typeof b?.score === "number" ? Math.round(b.score) : null, browser });
  return NextResponse.json({ ok: !error, stored: !error });
}
