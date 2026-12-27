/**
 * Stripe over its REST API (19 Dec): no package needed. Server only. Prices are set in the Stripe dashboard and named
 * by env vars (STRIPE_PRICE_CREDITS_150, STRIPE_PRICE_COHORT_25, STRIPE_PRICE_PACK_<ID>); nothing about price is in
 * the code.
 */
import { priceEnv, skus } from "./licence";
import { paidOn } from "./paid";
import { PAID_PACKS } from "./paid-packs";

function form(o: Record<string, string>): string {
  return Object.entries(o)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join("&");
}

async function stripe<T>(path: string, body?: Record<string, string>): Promise<T | null> {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || !paidOn()) return null;
  const r = await fetch(`https://api.stripe.com/v1/${path}`, {
    method: body ? "POST" : "GET",
    headers: { authorization: `Bearer ${key}`, ...(body ? { "content-type": "application/x-www-form-urlencoded" } : {}) },
    body: body ? form(body) : undefined,
  });
  return r.ok ? ((await r.json()) as T) : null;
}

export const LABELS: Record<string, { en: string; es: string }> = {
  "credits-150": { en: "150 credits for London Mate (AI conversation)", es: "150 créditos para London Mate (conversación con IA)" },
  "cohort-25": { en: "A class of 25: a tutor code and 25 pupil codes", es: "Una clase de 25: un código de profesor y 25 de alumno" },
  "complete-bundle": { en: "Every pack", es: "Todos los packs" },
  "family-bundle": { en: "Family: every pack on up to 5 phones in one home", es: "Familia: todos los packs en hasta 5 móviles de una casa" },
  ...Object.fromEntries(PAID_PACKS.map((p) => [`pack-${p.id}`, p.label])),
};

/** What's on sale: only skus whose Stripe price is set. Prices come from Stripe (cached for ten minutes). */
let cache: { at: number; items: { sku: string; label: { en: string; es: string }; price: string | null }[] } | null = null;
export async function onSale() {
  if (cache && Date.now() - cache.at < 600_000) return cache.items;
  const items = [];
  for (const sku of skus()) {
    const id = process.env[priceEnv(sku)];
    if (!id) continue;
    const p = await stripe<{ unit_amount: number | null; currency: string }>(`prices/${encodeURIComponent(id)}`);
    const price = p?.unit_amount != null ? new Intl.NumberFormat("en-GB", { style: "currency", currency: p.currency.toUpperCase() }).format(p.unit_amount / 100) : null;
    items.push({ sku, label: LABELS[sku] ?? { en: sku, es: sku }, price });
  }
  cache = { at: Date.now(), items };
  return items;
}

/** A Stripe Checkout page for one sku. targetHash: the key to top up (its hash only). */
/** gift (27 Dec): the buyer lands on a printable gift card instead of switching the key on for their own phone. */
export async function checkoutUrl(sku: string, origin: string, targetHash?: string, gift = false): Promise<string | null> {
  const price = process.env[priceEnv(sku)];
  if (!price) return null;
  const s = await stripe<{ url: string }>("checkout/sessions", {
    mode: "payment",
    "line_items[0][price]": price,
    "line_items[0][quantity]": "1",
    success_url: gift ? `${origin}/gift/card?session_id={CHECKOUT_SESSION_ID}` : `${origin}/unlock?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/unlock`,
    "metadata[sku]": sku,
    ...(targetHash ? { "metadata[target_hash]": targetHash } : {}),
    ...(gift ? { "metadata[gift]": "1" } : {}),
  });
  return s?.url ?? null;
}
