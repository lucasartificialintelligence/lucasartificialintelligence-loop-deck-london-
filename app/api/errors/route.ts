import { NextResponse } from "next/server";
import { admin } from "@/lib/supabase";

/**
 * Microphone and recognition errors, for learners who share scores: the error code ("not-allowed", "no-speech",
 * "audio-capture", "network"), the browser family and the lesson. No audio, no words, no name, no IP stored.
 */
const CODES = /^[a-z-]{2,30}$/;
export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as { device?: string; code?: string; browser?: string; lessonId?: string } | null;
  if (!b || !/^[0-9a-f-]{36}$/i.test(String(b.device)) || !CODES.test(String(b.code)) || !CODES.test(String(b.browser)) || !/^[a-z0-9-]{1,20}$/.test(String(b.lessonId))) return NextResponse.json({ error: "Bad" }, { status: 400 });
  const db = admin();
  if (!db) return NextResponse.json({ ok: true, stored: false });
  const { error } = await db.from("errors").insert({ device_id: b.device, code: b.code, browser: b.browser, lesson_id: b.lessonId });
  return NextResponse.json({ ok: !error, stored: !error });
}
