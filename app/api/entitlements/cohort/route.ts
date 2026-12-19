import { NextResponse } from "next/server";
import { isKeyFormat } from "@/lib/licence";
import { cohort, paymentsOn, tooMany } from "@/lib/licence-server";

/** A tutor's class: the pupil seat codes and which are in use. Only for the tutor's own key, on one of its devices. */
export async function POST(req: Request) {
  if (!paymentsOn()) return NextResponse.json({ error: "off" }, { status: 503 });
  if (tooMany(req, "cohort", 60)) return NextResponse.json({ error: "Too many tries." }, { status: 429 });
  const b = (await req.json().catch(() => null)) as { key?: string; device?: string } | null;
  if (!b?.key || !isKeyFormat(b.key) || !b.device) return NextResponse.json({ error: "unknown" }, { status: 400 });
  const c = await cohort(b.key, b.device);
  return c ? NextResponse.json(c) : NextResponse.json({ error: "unknown" }, { status: 404 });
}
