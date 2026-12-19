import { NextResponse } from "next/server";
import { hashKey, isKeyFormat, skus } from "@/lib/licence";
import { paymentsOn, tooMany } from "@/lib/licence-server";
import { checkoutUrl, onSale } from "@/lib/stripe";

/** Is anything on sale, and what (19 Dec). Off: { on: false } and nothing else. */
export async function GET() {
  if (!paymentsOn()) return NextResponse.json({ on: false, items: [] });
  return NextResponse.json({ on: true, items: await onSale() });
}

/** Start a purchase: { sku, topUpKey? } → { url } of Stripe's checkout page. */
export async function POST(req: Request) {
  if (!paymentsOn()) return NextResponse.json({ error: "Payments aren't switched on." }, { status: 503 });
  if (tooMany(req, "checkout", 30)) return NextResponse.json({ error: "Too many tries. Wait a few minutes." }, { status: 429 });
  const b = (await req.json().catch(() => null)) as { sku?: string; topUpKey?: string } | null;
  const sku = String(b?.sku ?? "");
  if (!skus().includes(sku)) return NextResponse.json({ error: "Unknown item." }, { status: 400 });
  const target = sku === "credits-150" && b?.topUpKey && isKeyFormat(b.topUpKey) ? await hashKey(b.topUpKey) : undefined;
  const url = await checkoutUrl(sku, new URL(req.url).origin, target);
  return url ? NextResponse.json({ url }) : NextResponse.json({ error: "Checkout isn't available for this item." }, { status: 503 });
}
