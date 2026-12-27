import { NextResponse } from "next/server";
import { admin, ipOf, pinCheck } from "@/lib/supabase";
import { checkPilot } from "@/lib/pilot";

/**
 * School pilot requests (27 Dec). POST: role, size band, course, term, work email, an optional note. Three per address
 * per hour. GET (studio PIN): the latest 100, for the owner to reply. Nothing about a pupil is accepted.
 */
const recent = new Map<string, number[]>();

export async function POST(req: Request) {
  const ip = ipOf(req);
  const now = Date.now();
  const mine = (recent.get(ip) || []).filter((t) => now - t < 3_600_000);
  if (mine.length >= 3) return NextResponse.json({ error: "Thanks: we've already got your request." }, { status: 429 });
  const r = checkPilot(await req.json().catch(() => null));
  if ("error" in r) return NextResponse.json(r, { status: 400 });
  mine.push(now);
  recent.set(ip, mine);
  if (recent.size > 5000) recent.clear();
  const db = admin();
  if (!db) return NextResponse.json({ ok: true, stored: false });
  const { error } = await db.from("pilot_requests").insert(r);
  return error ? NextResponse.json({ error: "Couldn't save it. Try again later." }, { status: 500 }) : NextResponse.json({ ok: true, stored: true });
}

export async function GET(req: Request) {
  if (!pinCheck(req)) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
  const db = admin();
  if (!db) return NextResponse.json({ pilots: [] });
  const { data, error } = await db.from("pilot_requests").select("role,size,course,term,email,note,created_at").order("created_at", { ascending: false }).limit(100);
  return error ? NextResponse.json({ error: error.message, pilots: [] }, { status: 500 }) : NextResponse.json({ pilots: data || [] });
}
