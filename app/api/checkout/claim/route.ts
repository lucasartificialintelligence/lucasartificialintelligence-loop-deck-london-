import { NextResponse } from "next/server";
import { claim, paymentsOn, tooMany } from "@/lib/licence-server";

/** Collect the key after paying (19 Dec): ?session_id=cs_… (Stripe adds it to the return link). Pending until the webhook lands. */
export async function GET(req: Request) {
  if (!paymentsOn()) return NextResponse.json({ error: "off" }, { status: 503 });
  if (tooMany(req, "claim", 60)) return NextResponse.json({ error: "Too many tries." }, { status: 429 });
  const id = new URL(req.url).searchParams.get("session_id") ?? "";
  if (!/^cs_(test|live)_[A-Za-z0-9]{10,200}$/.test(id)) return NextResponse.json({ error: "Bad session." }, { status: 400 });
  const got = await claim(id);
  return NextResponse.json(got ? { ready: true, ...got } : { ready: false });
}
