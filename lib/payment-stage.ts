/**
 * Payments in stages (26 Dec, #47). On top of PAID_SERVICES=on and PAYMENTS_ON=1, PAYMENTS_STAGE says how far
 * payments go, and each step waits for the owner's yes:
 *   off (default)  nothing is on sale.
 *   test           Stripe test mode only: refused unless the key is a test key (sk_test_…). No real money moves.
 *   schools        live, but only the class licence (invoiced schools).
 *   cards          live, everything on sale.
 * Anything else counts as off.
 */
export type Stage = "off" | "test" | "schools" | "cards";
export function stage(env: Record<string, string | undefined> = process.env): Stage {
  const s = (env.PAYMENTS_STAGE ?? "").trim().toLowerCase();
  return s === "test" || s === "schools" || s === "cards" ? s : "off";
}
/** May this item be sold now? */
export function stageAllows(sku: string, env: Record<string, string | undefined> = process.env): boolean {
  const st = stage(env);
  const key = env.STRIPE_SECRET_KEY ?? "";
  if (st === "off") return false;
  if (st === "test") return key.startsWith("sk_test_");
  if (key.startsWith("sk_test_")) return false; // a test key never runs a live stage
  if (st === "schools") return sku.startsWith("cohort");
  return true;
}
