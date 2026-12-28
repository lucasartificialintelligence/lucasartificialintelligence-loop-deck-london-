import { NextResponse } from "next/server";
import { admin, pinCheck } from "@/lib/supabase";
import { funnel, insights, lostSpots, type Row } from "@/lib/insights";
import { ALL_LESSONS } from "@/lib/lessons-list";
import { flagMatrix } from "@/lib/studio-tools";

/** The hardest lines across the course, from shared scores (the last 5,000). Studio PIN required. */
export async function GET(req: Request) {
  if (!pinCheck(req)) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
  const db = admin();
  if (!db) return NextResponse.json({ error: "Supabase isn't set up yet" }, { status: 503 });
  const { data, error } = await db.from("attempts").select("device_id,lesson_id,segment_id,scores,flags").order("created_at", { ascending: false }).limit(5000);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  // Where learners say they got lost (the table may not exist yet on an older database: then none).
  const lostRes = await db.from("lost").select("lesson_id,segment_id").order("created_at", { ascending: false }).limit(5000);
  return NextResponse.json({ total: (data || []).length, rows: insights((data || []) as Row[]), matrix: flagMatrix((data || []) as Row[]), funnel: funnel((data || []) as { device_id: string; lesson_id: string }[], ALL_LESSONS.filter((l) => /^l\d+$/.test(l.id)).slice(0, 12).map((l) => l.id)), lost: lostSpots((lostRes.data || []) as { lesson_id: string; segment_id: string }[]) });
}
