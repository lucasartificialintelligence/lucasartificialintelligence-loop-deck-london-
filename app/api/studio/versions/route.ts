import { NextResponse } from "next/server";
import { admin, pinCheck } from "@/lib/supabase";
import { checkLesson } from "@/lib/validate";

/** A lesson's saved versions, newest first (GET ?id=), and rolling back to one (POST {version}). Studio PIN required. */
export async function GET(req: Request) {
  if (!pinCheck(req)) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
  const db = admin();
  if (!db) return NextResponse.json({ versions: [] });
  const id = new URL(req.url).searchParams.get("id") || "";
  const { data, error } = await db.from("lesson_versions").select("id,published,created_at,script").eq("lesson_id", id).order("created_at", { ascending: false }).limit(30);
  if (error) return NextResponse.json({ error: error.message, versions: [] }, { status: 500 });
  return NextResponse.json({ versions: data || [] });
}

export async function POST(req: Request) {
  if (!pinCheck(req)) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
  const db = admin();
  if (!db) return NextResponse.json({ error: "Supabase isn't set up yet" }, { status: 503 });
  const body = (await req.json().catch(() => null)) as { version?: number } | null;
  const got = await db.from("lesson_versions").select("lesson_id,script").eq("id", Number(body?.version)).maybeSingle();
  const row = got.data as { lesson_id: string; script: unknown } | null;
  if (!row) return NextResponse.json({ error: "No such version" }, { status: 404 });
  const checked = checkLesson(row.script);
  if ("error" in checked) return NextResponse.json({ error: checked.error }, { status: 400 });
  // Restored as a draft: publish it again from the studio once it's checked.
  const { error } = await db.from("lessons").upsert({ id: row.lesson_id, module: checked.lesson.module, script: checked.lesson, published: false, updated_at: new Date().toISOString() });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  await db.from("lesson_versions").insert({ lesson_id: row.lesson_id, script: checked.lesson, published: false });
  return NextResponse.json({ ok: true, lesson: checked.lesson });
}
