import { NextResponse } from "next/server";
import { admin, STEMS_BUCKET } from "@/lib/supabase";

/**
 * Recorded lines for one lesson (27 Dec, growth #11): GET ?lesson=esh1 → { stems: { segmentId: url } }. Public, like
 * the stems themselves. Empty when nothing is recorded or Supabase isn't set up, so the device voice is used.
 * ?all=1 with the studio PIN: every recorded (lesson, segment), for the studio's "record these first" list.
 */
export async function GET(req: Request) {
  const u = new URL(req.url);
  const db = admin();
  if (u.searchParams.get("all") === "1") {
    const { pinCheck } = await import("@/lib/supabase");
    if (!pinCheck(req)) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
    if (!db) return NextResponse.json({ done: [] });
    const { data } = await db.from("stems").select("lesson_id,segment_id").limit(20000);
    return NextResponse.json({ done: (data || []).map((r) => `${r.lesson_id}|${r.segment_id}`) });
  }
  const id = u.searchParams.get("lesson") ?? "";
  if (!/^[a-z0-9-]{1,20}$/.test(id) || !db) return NextResponse.json({ stems: {} });
  const { data } = await db.from("stems").select("segment_id,path").eq("lesson_id", id);
  const stems: Record<string, string> = {};
  for (const s of data || []) stems[s.segment_id as string] = db.storage.from(STEMS_BUCKET).getPublicUrl(s.path as string).data.publicUrl;
  return NextResponse.json({ stems }, { headers: { "cache-control": "public, max-age=300" } });
}
