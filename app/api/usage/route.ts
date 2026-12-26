import { NextResponse } from "next/server";
import { admin } from "@/lib/supabase";

/**
 * Usage counts (26 Dec, #49). Does nothing unless USAGE_COUNTS is "on". Keeps one row per page view with only the page
 * and the day (supabase/usage.sql): no id, no IP, no browser details.
 */
export async function POST(req: Request) {
  if (process.env.USAGE_COUNTS !== "on") return new NextResponse(null, { status: 204 });
  const b = (await req.json().catch(() => null)) as { page?: string } | null;
  const page = String(b?.page ?? "");
  if (!/^\/[a-z0-9/_-]{0,80}(\?c=es)?$/i.test(page)) return new NextResponse(null, { status: 204 });
  const db = admin();
  if (db) await db.from("usage_counts").insert({ page, day: new Date().toISOString().slice(0, 10) });
  return new NextResponse(null, { status: 204 });
}
