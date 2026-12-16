import { NextResponse } from "next/server";
import { admin, pinCheck, STEMS_BUCKET } from "@/lib/supabase";
import { checkLesson } from "@/lib/validate";
import { publishGate } from "@/lib/studio-tools";
import { BUILT_IN } from "@/lib/lessons";
import type { Lesson } from "@/lib/types";

/**
 * Save (and optionally publish) a lesson from the studio. The studio PIN, in the x-studio-pin header, is required.
 * Every save is also kept in lesson_versions, for rollback. Publishing is refused while an x-ray or rhythm line has no
 * recording (a device voice can't do those), unless `force` is sent.
 */
export async function POST(req: Request) {
  if (!pinCheck(req)) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
  const db = admin();
  if (!db) return NextResponse.json({ error: "Supabase isn't set up yet (see .env.example)" }, { status: 503 });
  const body = (await req.json().catch(() => null)) as { script?: unknown; publish?: boolean; force?: boolean } | null;
  const checked = checkLesson(body?.script);
  if ("error" in checked) return NextResponse.json({ error: checked.error }, { status: 400 });
  const l = checked.lesson;
  if (body?.publish && !body.force) {
    const st = await db.from("stems").select("segment_id").eq("lesson_id", l.id);
    const need = publishGate(l, (st.data || []).map((r) => String((r as { segment_id: string }).segment_id)));
    if (need.length) return NextResponse.json({ error: `Graba antes de publicar: ${need.join(", ")}`, need }, { status: 409 });
  }
  const { error } = await db.from("lessons").upsert({ id: l.id, module: l.module, script: l, published: !!body?.publish, updated_at: new Date().toISOString() });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  // History is best effort: a database without the table yet still saves.
  await db.from("lesson_versions").insert({ lesson_id: l.id, script: l, published: !!body?.publish });
  return NextResponse.json({ ok: true, published: !!body?.publish });
}

/**
 * Without ?id: check the PIN without saving anything. With ?id: the latest saved version, published or not, and its
 * recordings (for the studio and the phone preview).
 */
export async function GET(req: Request) {
  const ok = pinCheck(req);
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ ok, supabase: !!admin() });
  if (!ok) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
  const db = admin();
  let lesson: Lesson | null = BUILT_IN[id] || null;
  let published = !!lesson;
  const stems: Record<string, string> = {};
  if (db) {
    const [one, st] = await Promise.all([db.from("lessons").select("script,published").eq("id", id).maybeSingle(), db.from("stems").select("segment_id,path").eq("lesson_id", id)]);
    const row = one.data as { script: Lesson; published: boolean } | null;
    if (row?.script) {
      lesson = row.script;
      published = row.published;
    }
    for (const s of (st.data || []) as { segment_id: string; path: string }[]) stems[s.segment_id] = db.storage.from(STEMS_BUCKET).getPublicUrl(s.path).data.publicUrl;
  }
  return lesson ? NextResponse.json({ lesson, stems, published }) : NextResponse.json({ error: "No such lesson" }, { status: 404 });
}
