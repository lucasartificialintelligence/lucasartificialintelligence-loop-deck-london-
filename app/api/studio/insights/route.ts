import { NextResponse } from "next/server";
import { admin, pinOk } from "@/lib/supabase";
import { insights, type Row } from "@/lib/insights";

/** The hardest lines across the course, from shared scores (the last 5,000). Studio PIN required. */
export async function GET(req: Request) {
  if (!pinOk(req.headers.get("x-studio-pin"))) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
  const db = admin();
  if (!db) return NextResponse.json({ error: "Supabase isn't set up yet" }, { status: 503 });
  const { data, error } = await db.from("attempts").select("lesson_id,segment_id,scores,flags").order("created_at", { ascending: false }).limit(5000);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ total: (data || []).length, rows: insights((data || []) as Row[]) });
}
