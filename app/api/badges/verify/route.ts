import { NextResponse } from "next/server";
import { checkJwt } from "@/lib/badge-sign";

/** Check a badge: was it signed by Loop Deck's key, and is it unchanged? Nothing is stored. */
export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as { jwt?: string } | null;
  const jwt = String(b?.jwt ?? "");
  if (!jwt || jwt.length > 20_000) return NextResponse.json({ valid: false, reason: "format" }, { status: 400 });
  return NextResponse.json(checkJwt(jwt), { headers: { "Cache-Control": "no-store" } });
}
