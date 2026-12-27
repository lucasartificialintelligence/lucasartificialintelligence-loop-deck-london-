/**
 * What's paid (19 Dec). Empty on purpose: nothing in Loop Deck is behind a paywall until the owner decides what goes
 * in a pack and sets its price in Stripe. To make a pack: add it here with the pages it unlocks, create a one-time price
 * in Stripe, and set STRIPE_PRICE_PACK_<ID> (the id in capitals, "-" as "_") in Vercel. See docs/MONETISATION_RUNBOOK.md.
 *
 * Example (not active):
 *   { id: "uk-survival", label: { en: "UK survival pack", es: "Pack de supervivencia en el Reino Unido" },
 *     routes: ["/lesson/rescue-gp", "/lesson/rescue-flat"], free: ["/lesson/rescue-gp"] }
 */
export type PaidPack = {
  id: string;
  label: { en: string; es: string };
  /** Pages this pack unlocks: exact paths, or a prefix ending in "*". */
  routes: string[];
  /** Pages inside the pack that stay free as a taster. */
  free?: string[];
};

export const PAID_PACKS: PaidPack[] = [];

/** Credits that come with a pack, for London Mate or the pronunciation check, to try them. */
export const PACK_STARTER_CREDITS = 15;
/** The size of a credit top-up. */
export const CREDIT_PACK_SIZE = 150;
/** Pupils in a cohort: one device each, and no AI credits (no pupil's words go to an AI). */
export const COHORT_SEATS = 25;
/** A solo licence works on this many devices (a phone, a tablet, a laptop). */
export const SOLO_DEVICES = 3;
/** A family key (27 Dec): the same packs on up to 5 phones in one home. Keep equal to FAMILY_PHONES in content/pricing.ts. */
export const FAMILY_DEVICES = 5;

const matches = (path: string, r: string) => (r.endsWith("*") ? path.startsWith(r.slice(0, -1)) : path === r);

/** The pack a page belongs to, if any (and it isn't one of the free tasters). */
export function packFor(path: string, packs: PaidPack[] = PAID_PACKS): PaidPack | null {
  const clean = path.split(/[?#]/)[0]!.replace(/\/$/, "") || "/";
  for (const p of packs) {
    if ((p.free ?? []).some((r) => matches(clean, r))) continue;
    if (p.routes.some((r) => matches(clean, r))) return p;
  }
  return null;
}
