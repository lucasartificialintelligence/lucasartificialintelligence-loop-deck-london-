import { NextResponse } from "next/server";
import { admin, pinCheck } from "@/lib/supabase";
import { byBrowser } from "@/lib/usage-view";

/**
 * Speech-recognition problems by browser (1 Jan, review #1 and #10), from the error codes learners who share already
 * send: no words, no audio. Last 60 days. Studio PIN required.
 */
export async function GET(req: Request) {
  if (!pinCheck(req)) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
  const db = admin();
  if (!db) return NextResponse.json({ rows: [], off: true });
  const since = new Date(Date.now() - 60 * 86_400_000).toISOString();
  const { data, error } = await db.from("errors").select("browser, code, device_id").gte("created_at", since).limit(20000);
  if (error) return NextResponse.json({ rows: [], error: "not set up" });
  return NextResponse.json({ rows: byBrowser((data ?? []) as { browser: string; code: string; device_id: string }[]) });
}
