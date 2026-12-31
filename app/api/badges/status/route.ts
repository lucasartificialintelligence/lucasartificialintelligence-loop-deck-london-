import { NextResponse } from "next/server";
import { signingKey } from "@/lib/badge-sign";

/** Whether verifiable badges are switched on (the owner has added the signing key). */
export function GET() {
  return NextResponse.json({ on: !!signingKey() }, { headers: { "Cache-Control": "no-store" } });
}
