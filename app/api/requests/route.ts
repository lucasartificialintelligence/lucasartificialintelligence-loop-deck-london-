import { NextResponse } from "next/server";
import { admin, ipOf, pinCheck } from "@/lib/supabase";

/**
 * "Which phrase do you want to learn?". POST {text, context?}: the request only, no name or contact (an email or phone
 * number in it is removed). Five per address per hour. GET (studio PIN): the latest 200, for planning lessons.
 */
const recent = new Map<string, number[]>();
const scrub = (s: unknown, n: number) =>
  String(s || "")
    .replace(/\S+@\S+\.\S+/g, "[…]")
    .replace(/\+?\d[\d\s-]{7,}\d/g, "[…]")
    .trim()
    .slice(0, n);

export async function POST(req: Request) {
  const ip = ipOf(req);
  const now = Date.now();
  const mine = (recent.get(ip) || []).filter((t) => now - t < 3_600_000);
  const body = (await req.json().catch(() => null)) as { text?: string; context?: string; ui?: string } | null;
  const en = body?.ui === "en";
  if (mine.length >= 5) return NextResponse.json({ error: en ? "Thanks: you've sent us several already. Try again later." : "Gracias: ya nos has enviado varias. Prueba más tarde." }, { status: 429 });
  const text = scrub(body?.text, 200);
  if (text.length < 3) return NextResponse.json({ error: en ? "Type the phrase" : "Escribe la frase" }, { status: 400 });
  mine.push(now);
  recent.set(ip, mine);
  if (recent.size > 5000) recent.clear();
  const db = admin();
  if (!db) return NextResponse.json({ ok: true, stored: false });
  const { error } = await db.from("phrase_requests").insert({ text, context: scrub(body?.context, 200) || null });
  return error ? NextResponse.json({ error: error.message }, { status: 500 }) : NextResponse.json({ ok: true, stored: true });
}

export async function GET(req: Request) {
  if (!pinCheck(req)) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
  const db = admin();
  if (!db) return NextResponse.json({ requests: [] });
  const { data, error } = await db.from("phrase_requests").select("text,context,created_at").order("created_at", { ascending: false }).limit(200);
  return error ? NextResponse.json({ error: error.message, requests: [] }, { status: 500 }) : NextResponse.json({ requests: data || [] });
}
