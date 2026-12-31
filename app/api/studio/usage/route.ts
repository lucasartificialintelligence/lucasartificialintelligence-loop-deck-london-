import { NextResponse } from "next/server";
import { admin, pinCheck } from "@/lib/supabase";

/**
 * Usage counts for the owner (31 Dec, the sixth set #20): totals per page over the last 30 days, from usage_daily.
 * Counts only: the table holds the page and the day, nothing about anyone. Studio PIN required.
 */
export async function GET(req: Request) {
  if (!pinCheck(req)) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
  const db = admin();
  if (!db) return NextResponse.json({ rows: [], off: true });
  const since = new Date(Date.now() - 30 * 86_400_000).toISOString().slice(0, 10);
  const { data, error } = await db.from("usage_daily").select("page, views, day").gte("day", since).limit(5000);
  if (error) return NextResponse.json({ rows: [], error: "not set up" });
  const tot = new Map<string, number>();
  for (const r of (data ?? []) as { page: string; views: number }[]) tot.set(r.page, (tot.get(r.page) ?? 0) + Number(r.views));
  return NextResponse.json({ rows: [...tot].map(([page, views]) => ({ page, views })).sort((a, b) => b.views - a.views) });
}
