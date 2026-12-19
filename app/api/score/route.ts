import { NextResponse } from "next/server";
import { PAID_OFF, paidOn } from "@/lib/paid";

/**
 * A server-side pronunciation score (phonemes, stress, intonation) from a paid API such as Speechace, which documents a
 * British English dialect. Off until SPEECHACE_KEY is set and the integration is written and tested against their
 * current documentation; until then the on-device score is used and the app says so.
 */
export async function POST() {
  if (!paidOn()) return NextResponse.json({ error: PAID_OFF }, { status: 501 });
  if (!process.env.SPEECHACE_KEY) return NextResponse.json({ error: "Server scoring isn't switched on. The score on your phone is used instead." }, { status: 501 });
  return NextResponse.json({ error: "Server scoring is set up but not built yet." }, { status: 501 });
}
