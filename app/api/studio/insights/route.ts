import { NextResponse } from "next/server";
import { admin, pinOk } from "@/lib/supabase";
import { insights, lostSpots, type Row } from "@/lib/insights";

/** The hardest lines across the course, from shared scores (the last 5,000). Studio PIN required. */
export async function GET(req: Request) {
  if (!pinOk(req.headers.get("x-studio-pin"))) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
  const db = admin();
  if (!db) return NextResponse.json({ error: "Supabase isn't set up yet" }, { status: 503 });
  const { data, error } = await db.from("attempts").select("lesson_id,segment_id,scores,flags").order("created_at", { ascending: false }).limit(5000);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  // Where learners say they got lost (the table may not exist yet on an older database: then none).
  const lostRes = await db.from("lost").select("lesson_id,segment_id").order("created_at", { ascending: false }).limit(5000);
  return NextResponse.json({ total: (data || []).length, rows: insights((data || []) as Row[]), lost: lostSpots((lostRes.data || []) as { lesson_id: string; segment_id: string }[]) });
}
