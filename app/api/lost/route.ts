import { NextResponse } from "next/server";
import { admin } from "@/lib/supabase";

/** "Where did you get lost?": one segment id from a learner who shares scores. No audio, no words, no name. */
export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as { device?: string; lessonId?: string; segmentId?: string } | null;
  if (!b || !/^[0-9a-f-]{36}$/i.test(String(b.device)) || !/^[a-z0-9-]{1,20}$/i.test(String(b.lessonId)) || !/^[a-z0-9.-]{1,30}$/i.test(String(b.segmentId))) return NextResponse.json({ error: "Bad" }, { status: 400 });
  const db = admin();
  if (!db) return NextResponse.json({ ok: true, stored: false });
  const { error } = await db.from("lost").insert({ device_id: b.device, lesson_id: b.lessonId, segment_id: b.segmentId });
  return NextResponse.json({ ok: !error, stored: !error });
}
