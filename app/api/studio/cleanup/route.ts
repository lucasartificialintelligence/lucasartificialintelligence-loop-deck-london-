import { NextResponse } from "next/server";
import { admin, pinCheck, STEMS_BUCKET } from "@/lib/supabase";

/**
 * Tidy a lesson's recordings. POST {lessonId, orphans: [segment ids]} removes the recordings of lines the lesson no
 * longer has, and every stored file no line points to any more (the old takes left behind by re-recording).
 * Studio PIN required. Returns how many files went.
 */
export async function POST(req: Request) {
  if (!pinCheck(req)) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
  const db = admin();
  if (!db) return NextResponse.json({ error: "Supabase isn't set up yet" }, { status: 503 });
  const body = (await req.json().catch(() => null)) as { lessonId?: string; orphans?: string[] } | null;
  const lessonId = String(body?.lessonId || "");
  if (!/^[a-z0-9-]{1,20}$/.test(lessonId)) return NextResponse.json({ error: "Bad lesson" }, { status: 400 });
  const orphans = (body?.orphans || []).filter((x) => /^[a-z0-9.-]{1,30}$/i.test(x)).slice(0, 500);
  if (orphans.length) {
    const del = await db.from("stems").delete().eq("lesson_id", lessonId).in("segment_id", orphans);
    if (del.error) return NextResponse.json({ error: del.error.message }, { status: 500 });
  }
  const kept = await db.from("stems").select("path").eq("lesson_id", lessonId);
  const keep = new Set(((kept.data || []) as { path: string }[]).map((r) => r.path));
  const listed = await db.storage.from(STEMS_BUCKET).list(lessonId, { limit: 1000 });
  const gone = (listed.data || []).map((f) => `${lessonId}/${f.name}`).filter((p) => !keep.has(p));
  if (gone.length) {
    const rm = await db.storage.from(STEMS_BUCKET).remove(gone);
    if (rm.error) return NextResponse.json({ error: rm.error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true, lines: orphans.length, files: gone.length });
}
