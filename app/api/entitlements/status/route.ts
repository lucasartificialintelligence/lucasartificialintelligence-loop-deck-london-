import { NextResponse } from "next/server";
import { isKeyFormat, publicView } from "@/lib/licence";
import { findLicence, paymentsOn, tooMany } from "@/lib/licence-server";

/** What a key unlocks now (credits left, packs), for a device already on it. Changes nothing. */
export async function POST(req: Request) {
  if (!paymentsOn()) return NextResponse.json({ error: "off" }, { status: 503 });
  if (tooMany(req, "status", 120)) return NextResponse.json({ error: "Too many tries." }, { status: 429 });
  const b = (await req.json().catch(() => null)) as { key?: string; device?: string } | null;
  if (!b?.key || !isKeyFormat(b.key) || !b.device) return NextResponse.json({ error: "unknown" }, { status: 400 });
  const l = await findLicence(b.key);
  if (!l || !l.devices.includes(b.device)) return NextResponse.json({ error: "unknown" }, { status: 404 });
  return NextResponse.json(publicView(l));
}
