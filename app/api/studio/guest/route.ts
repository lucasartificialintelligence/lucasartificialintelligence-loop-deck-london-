import { NextResponse } from "next/server";
import { pinCheck } from "@/lib/supabase";
import { makeToken } from "@/lib/guest-token";

/** Make a guest link for a voice actor: one lesson, one voice, for 1–14 days. Studio PIN required. */
export async function POST(req: Request) {
  if (!pinCheck(req)) return NextResponse.json({ error: "Wrong PIN" }, { status: 401 });
  const body = (await req.json().catch(() => null)) as { lessonId?: string; voice?: string; days?: number } | null;
  const l = String(body?.lessonId || "");
  const v = String(body?.voice || "");
  if (!/^[a-z0-9-]{1,20}$/.test(l) || !["guide", "a", "b", "local"].includes(v)) return NextResponse.json({ error: "Pick a lesson and a voice" }, { status: 400 });
  const days = Math.min(14, Math.max(1, Math.round(Number(body?.days) || 7)));
  const token = await makeToken(process.env.STUDIO_PIN || "", { l, v, exp: Date.now() + days * 86_400_000 });
  return NextResponse.json({ token, path: `/studio/guest?t=${encodeURIComponent(token)}`, days });
}

/** What a guest link allows (GET ?t=), so the guest page can show the right lines; nothing if it has expired. */
export async function GET(req: Request) {
  const { readToken } = await import("@/lib/guest-token");
  const g = await readToken(process.env.STUDIO_PIN || "", new URL(req.url).searchParams.get("t"));
  return g ? NextResponse.json({ lessonId: g.l, voice: g.v, until: new Date(g.exp).toISOString() }) : NextResponse.json({ error: "Este enlace ha caducado o no es válido." }, { status: 401 });
}
