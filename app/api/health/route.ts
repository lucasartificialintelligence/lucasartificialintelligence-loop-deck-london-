import { NextResponse } from "next/server";
import { admin, STEMS_BUCKET, within } from "@/lib/supabase";
import { paidOn } from "@/lib/paid";

export const dynamic = "force-dynamic";

/** Is everything wired? Database, stems bucket, and which optional keys are set (never their values). */
export async function GET() {
  const db = admin();
  let database = false;
  let bucket = false;
  if (db) {
    database = !(await within(db.from("lessons").select("id", { head: true, count: "exact" }), 2500))?.error;
    bucket = !(await within(db.storage.from(STEMS_BUCKET).list("", { limit: 1 }), 2500))?.error;
  }
  const env = {
    supabase: !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY,
    studioPin: !!process.env.STUDIO_PIN,
    paidServices: paidOn(),
    aiDrafts: paidOn() && !!process.env.ANTHROPIC_API_KEY,
    londonMate: paidOn() && !!process.env.ANTHROPIC_API_KEY && process.env.MATE_ON === "1",
  };
  const ok = !env.supabase || (database && bucket);
  return NextResponse.json({ ok, database, bucket, env, at: new Date().toISOString() }, { status: ok ? 200 : 503 });
}
