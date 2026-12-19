import { NextResponse } from "next/server";
import { isKeyFormat } from "@/lib/licence";
import { activate, paymentsOn, tooMany } from "@/lib/licence-server";

const device = (s: unknown) => (typeof s === "string" && /^[a-f0-9-]{16,64}$/i.test(s) ? s : null);

/** Use a key on this device: { key, device } → what it unlocks. Up to 3 devices for a buyer, 1 for a pupil's seat. */
export async function POST(req: Request) {
  if (!paymentsOn()) return NextResponse.json({ error: "off" }, { status: 503 });
  if (tooMany(req, "activate", 20)) return NextResponse.json({ error: "Too many tries. Wait 15 minutes." }, { status: 429 });
  const b = (await req.json().catch(() => null)) as { key?: string; device?: string } | null;
  const d = device(b?.device);
  if (!b?.key || !isKeyFormat(b.key) || !d) return NextResponse.json({ error: "unknown" }, { status: 400 });
  const r = await activate(b.key, d);
  return r.ok ? NextResponse.json(r.licence) : NextResponse.json({ error: r.why }, { status: r.why === "unknown" ? 404 : 403 });
}
