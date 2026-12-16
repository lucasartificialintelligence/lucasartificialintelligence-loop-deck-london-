import { NextResponse } from "next/server";
import { admin, pinCheck, STEMS_BUCKET } from "@/lib/supabase";
import { readToken } from "@/lib/guest-token";
import { getLesson } from "@/lib/lessons";
import { recordable } from "@/lib/validate";

/**
 * Upload one recorded line (a browser recording, trimmed and levelled to WAV in the studio; up to 4 MB) for a segment.
 * The studio PIN is required, or a guest link's token (x-guest-token) for that lesson and voice.
 */
export async function POST(req: Request) {
  const guest = req.headers.get("x-guest-token") ? await readToken(process.env.STUDIO_PIN || "", req.headers.get("x-guest-token")) : null;
  if (!guest && !pinCheck(req)) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
  const db = admin();
  if (!db) return NextResponse.json({ error: "Supabase isn't set up yet" }, { status: 503 });
  const form = await req.formData();
  const lessonId = String(form.get("lessonId") || "");
  const segmentId = String(form.get("segmentId") || "");
  const voice = String(form.get("voice") || "");
  const file = form.get("file");
  if (!/^[a-z0-9-]{1,20}$/.test(lessonId) || !/^[a-z0-9.-]{1,30}$/i.test(segmentId) || !["guide", "a", "b", "local"].includes(voice)) return NextResponse.json({ error: "Bad segment" }, { status: 400 });
  if (guest && (guest.l !== lessonId || guest.v !== voice)) return NextResponse.json({ error: "This link is for another lesson or voice" }, { status: 403 });
  if (guest) {
    const found = await getLesson(lessonId);
    if (!found || !recordable(found.lesson).some((x) => x.id === segmentId && x.voice === voice)) return NextResponse.json({ error: "That line isn't this voice's" }, { status: 403 });
  }
  if (!(file instanceof Blob) || file.size > 4_000_000 || !/^audio\//.test(file.type)) return NextResponse.json({ error: "An audio file under 4 MB" }, { status: 400 });
  const ext = file.type.includes("wav") ? "wav" : file.type.includes("mp4") ? "m4a" : file.type.includes("mpeg") ? "mp3" : file.type.includes("ogg") ? "ogg" : "webm";
  const path = `${lessonId}/${segmentId}-${Date.now()}.${ext}`;
  const up = await db.storage.from(STEMS_BUCKET).upload(path, file, { contentType: file.type, upsert: false });
  if (up.error) return NextResponse.json({ error: up.error.message }, { status: 500 });
  const { error } = await db.from("stems").upsert({ lesson_id: lessonId, segment_id: segmentId, voice, path });
  return error ? NextResponse.json({ error: error.message }, { status: 500 }) : NextResponse.json({ ok: true, url: db.storage.from(STEMS_BUCKET).getPublicUrl(path).data.publicUrl });
}
