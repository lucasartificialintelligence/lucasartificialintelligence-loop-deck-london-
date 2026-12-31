import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { buildCredential, checkRequest } from "@/lib/badge-credential";
import { signCredential, signingKey } from "@/lib/badge-sign";

/**
 * Sign one completion badge (31 Dec). Adults only (the learner confirms 18+); the name is optional and typed by them.
 * Nothing is stored: not the badge, not the name, not the address it came from. A light per-instance limit stops
 * anyone minting thousands.
 */
const hits = new Map<string, number[]>();
function limited(ip: string, now = Date.now()) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 20;
}

export async function POST(req: Request) {
  const key = signingKey();
  if (!key) return NextResponse.json({ error: "off" }, { status: 503 });
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0]!.trim() || "local";
  if (limited(ip)) return NextResponse.json({ error: "slow" }, { status: 429 });
  const c = checkRequest(await req.json().catch(() => null));
  if (!c.ok) return NextResponse.json({ error: c.error }, { status: 400 });
  const credential = buildCredential(c.req, c.a, randomUUID());
  return NextResponse.json({ jwt: signCredential(credential, key), credential }, { headers: { "Cache-Control": "no-store" } });
}
