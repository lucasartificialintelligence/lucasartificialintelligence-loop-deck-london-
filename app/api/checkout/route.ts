import { NextResponse } from "next/server";
import { hashKey, isKeyFormat, skus } from "@/lib/licence";
import { paymentsOn, tooMany } from "@/lib/licence-server";
import { checkoutUrl, onSale } from "@/lib/stripe";
import { stageAllows } from "@/lib/payment-stage";

/** Is anything on sale, and what (19 Dec). Off: { on: false } and nothing else. */
export async function GET() {
  if (!paymentsOn()) return NextResponse.json({ on: false, items: [] });
  // 26 Dec (#47): only what the current payment stage allows.
  const items = (await onSale()).filter((i) => stageAllows(i.sku));
  return NextResponse.json({ on: items.length > 0, items });
}

/** Start a purchase: { sku, topUpKey?, gift? } → { url } of Stripe's checkout page. */
export async function POST(req: Request) {
  if (!paymentsOn()) return NextResponse.json({ error: "Payments aren't switched on." }, { status: 503 });
  if (tooMany(req, "checkout", 30)) return NextResponse.json({ error: "Too many tries. Wait a few minutes." }, { status: 429 });
  const b = (await req.json().catch(() => null)) as { sku?: string; topUpKey?: string; gift?: boolean } | null;
  const sku = String(b?.sku ?? "");
  if (!skus().includes(sku)) return NextResponse.json({ error: "Unknown item." }, { status: 400 });
  if (!stageAllows(sku)) return NextResponse.json({ error: "This isn't on sale yet." }, { status: 503 });
  const target = sku === "credits-150" && b?.topUpKey && isKeyFormat(b.topUpKey) ? await hashKey(b.topUpKey) : undefined;
  // A gift is a new key for someone else, never a top-up of the buyer's own.
  const gift = b?.gift === true && sku !== "credits-150" && !sku.startsWith("cohort");
  const url = await checkoutUrl(sku, new URL(req.url).origin, gift ? undefined : target, gift);
  return url ? NextResponse.json({ url }) : NextResponse.json({ error: "Checkout isn't available for this item." }, { status: 503 });
}
