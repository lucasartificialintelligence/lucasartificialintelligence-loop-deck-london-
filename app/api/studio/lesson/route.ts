import { NextResponse } from "next/server";
import { admin, pinOk } from "@/lib/supabase";
import { checkLesson } from "@/lib/validate";

/** Save (and optionally publish) a lesson from the studio. The studio PIN, in the x-studio-pin header, is required. */
export async function POST(req: Request) {
  if (!pinOk(req.headers.get("x-studio-pin"))) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
  const db = admin();
  if (!db) return NextResponse.json({ error: "Supabase isn't set up yet (see .env.example)" }, { status: 503 });
  const body = (await req.json().catch(() => null)) as { script?: unknown; publish?: boolean } | null;
  const checked = checkLesson(body?.script);
  if ("error" in checked) return NextResponse.json({ error: checked.error }, { status: 400 });
  const { error } = await db.from("lessons").upsert({ id: checked.lesson.id, module: checked.lesson.module, script: checked.lesson, published: !!body?.publish, updated_at: new Date().toISOString() });
  return error ? NextResponse.json({ error: error.message }, { status: 500 }) : NextResponse.json({ ok: true, published: !!body?.publish });
}

/** Check the PIN without saving anything. */
export async function GET(req: Request) {
  return NextResponse.json({ ok: pinOk(req.headers.get("x-studio-pin")), supabase: !!admin() });
}
