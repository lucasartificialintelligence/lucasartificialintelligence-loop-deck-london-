import { NextResponse } from "next/server";
import { admin, pinOk } from "@/lib/supabase";

/** Which lines are recorded, for a few lessons at once (the studio's Block 1 tracker). Studio PIN required. */
export async function GET(req: Request) {
  if (!pinOk(req.headers.get("x-studio-pin"))) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
  const ids = (new URL(req.url).searchParams.get("ids") || "").split(",").filter((x) => /^[a-z0-9-]{1,20}$/.test(x)).slice(0, 20);
  const db = admin();
  if (!db || !ids.length) return NextResponse.json({ recorded: {} });
  const { data, error } = await db.from("stems").select("lesson_id,segment_id").in("lesson_id", ids);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  const recorded: Record<string, string[]> = {};
  for (const r of data || []) (recorded[r.lesson_id as string] ||= []).push(r.segment_id as string);
  return NextResponse.json({ recorded });
}
