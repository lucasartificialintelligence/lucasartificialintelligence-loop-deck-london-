import { NextResponse } from "next/server";
import { hashKey, isKeyFormat } from "@/lib/licence";
import { paymentsOn, tooMany } from "@/lib/licence-server";
import { admin } from "@/lib/supabase";

/** "Remove this device" (changing phone): frees this device's slot on the key, atomically. Only the device itself can. */
export async function POST(req: Request) {
  if (!paymentsOn()) return NextResponse.json({ error: "off" }, { status: 503 });
  if (tooMany(req, "release", 20)) return NextResponse.json({ error: "Too many tries." }, { status: 429 });
  const b = (await req.json().catch(() => null)) as { key?: string; device?: string } | null;
  if (!b?.key || !isKeyFormat(b.key) || !b.device) return NextResponse.json({ error: "unknown" }, { status: 400 });
  const { data } = await admin()!.rpc("release_device", { p_hash: await hashKey(b.key), p_device: b.device });
  return data ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "unknown" }, { status: 404 });
}
