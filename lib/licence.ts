/**
 * Licence keys without accounts (19 Dec, adapted from Gemini's spec to Vercel + Supabase). A purchase makes a key
 * (LD-XXXX-XXXX); the key is the proof of purchase, kept on the device and in its .loopdeck backup. No name, email or
 * password is stored by Loop Deck: Stripe keeps the receipt. The database keeps only a hash of each key.
 * Shared, pure helpers (also used by the tests); the database side is lib/licence-server.ts.
 */
import { COHORT_SEATS, CREDIT_PACK_SIZE, FAMILY_DEVICES, PACK_STARTER_CREDITS, PAID_PACKS, SOLO_DEVICES, type PaidPack } from "./paid-packs";

/** No 0/O, 1/I/L: easy to read out and type. */
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

function chunk(n: number): string {
  const bytes = new Uint8Array(n);
  crypto.getRandomValues(bytes);
  // 31 symbols; 256 % 31 leaves a tiny bias, so draw again for the top values.
  let out = "";
  for (let i = 0; i < n; i++) {
    let b = bytes[i]!;
    while (b >= 248) b = crypto.getRandomValues(new Uint8Array(1))[0]!;
    out += ALPHABET[b % 31];
  }
  return out;
}

export type KeyKind = "solo" | "cohort_admin" | "student_voucher";

/** A new key: LD-XXXX-XXXX (solo), LD-ADM-XXXX-XXXX (a tutor's cohort), LD-STU-XXXX-XXXX (a pupil's seat). */
export function newKey(kind: KeyKind = "solo"): string {
  const pre = kind === "cohort_admin" ? "LD-ADM-" : kind === "student_voucher" ? "LD-STU-" : "LD-";
  return `${pre}${chunk(4)}-${chunk(4)}`;
}

/** Tidy what someone typed or pasted: capitals, no spaces, long dashes as "-". */
export function tidyKey(s: string): string {
  return s.trim().toUpperCase().replace(/\s+/g, "").replace(/[–—]/g, "-");
}

export function isKeyFormat(s: string): boolean {
  return /^LD-(ADM-|STU-)?[A-HJKMNP-Z2-9]{4}-[A-HJKMNP-Z2-9]{4}$/.test(tidyKey(s));
}

export function kindOf(key: string): KeyKind {
  const k = tidyKey(key);
  return k.startsWith("LD-ADM-") ? "cohort_admin" : k.startsWith("LD-STU-") ? "student_voucher" : "solo";
}

const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");

/** What the database keeps instead of the key itself. */
export async function hashKey(key: string): Promise<string> {
  return hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`loopdeck-licence:${tidyKey(key)}`)));
}

/**
 * Stripe's webhook signature (Stripe-Signature: t=…,v1=…): HMAC-SHA256 of "t.body" with the endpoint's secret, compared
 * in constant time, and no older than five minutes. Done by hand so no Stripe package is needed.
 */
export async function verifyStripeSignature(body: string, header: string | null, secret: string, nowSec = Math.floor(Date.now() / 1000), tolerance = 300): Promise<boolean> {
  if (!header || !secret) return false;
  const parts = header.split(",").map((p) => p.split("=") as [string, string]);
  const t = Number(parts.find(([k]) => k === "t")?.[1]);
  const sigs = parts.filter(([k]) => k === "v1").map(([, v]) => v);
  if (!Number.isFinite(t) || !sigs.length || Math.abs(nowSec - t) > tolerance) return false;
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const want = hex(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(`${t}.${body}`)));
  return sigs.some((s) => s.length === want.length && [...s].reduce((d, c, i) => d | (c.charCodeAt(0) ^ want.charCodeAt(i)), 0) === 0);
}

/** What a purchase gives. The price lives in Stripe; only what it unlocks lives here. */
export type Grant =
  | { kind: "solo"; packs: string[]; credits: number; maxDevices: number }
  | { kind: "topup"; credits: number }
  | { kind: "cohort"; packs: string[]; seats: number };

/** The things that can be bought: credits, a cohort, and one per paid pack. */
export function skus(packs: PaidPack[] = PAID_PACKS): string[] {
  return ["credits-150", "cohort-25", ...packs.map((p) => `pack-${p.id}`), ...(packs.length > 1 ? ["complete-bundle", "family-bundle"] : [])];
}

export function grantFor(sku: string, packs: PaidPack[] = PAID_PACKS): Grant | null {
  if (sku === "credits-150") return { kind: "topup", credits: CREDIT_PACK_SIZE };
  if (sku === "cohort-25") return { kind: "cohort", packs: packs.map((p) => p.id), seats: COHORT_SEATS };
  // 27 Dec: everything, on up to 5 phones in one home. Each phone keeps its own progress (it lives on the phone).
  if (sku === "family-bundle" && packs.length > 1) return { kind: "solo", packs: packs.map((p) => p.id), credits: PACK_STARTER_CREDITS * 2, maxDevices: FAMILY_DEVICES };
  if (sku === "complete-bundle" && packs.length > 1) return { kind: "solo", packs: packs.map((p) => p.id), credits: PACK_STARTER_CREDITS * 2, maxDevices: SOLO_DEVICES };
  const p = packs.find((x) => sku === `pack-${x.id}`);
  return p ? { kind: "solo", packs: [p.id], credits: PACK_STARTER_CREDITS, maxDevices: SOLO_DEVICES } : null;
}

/** The env var holding a sku's Stripe price: credits-150 → STRIPE_PRICE_CREDITS_150. */
export const priceEnv = (sku: string) => `STRIPE_PRICE_${sku.replace(/-/g, "_").toUpperCase()}`;

/** A licence as the database holds it. */
export type Licence = {
  key_hash: string;
  kind: KeyKind;
  packs: string[];
  credits: number;
  max_devices: number;
  devices: string[];
  voucher_codes: string[] | null;
  parent_hash: string | null;
  revoked: boolean;
  expires_at: string | null;
};

export type Refusal = "unknown" | "revoked" | "expired" | "full";

/** Can this device use this licence? The same rule the database applies atomically (activate_licence). */
export function canBind(l: Licence | null, device: string, now = Date.now()): true | Refusal {
  if (!l) return "unknown";
  if (l.revoked) return "revoked";
  if (l.expires_at && Date.parse(l.expires_at) <= now) return "expired";
  if (l.devices.includes(device) || l.devices.length < l.max_devices) return true;
  return "full";
}

/** Can this device spend n credits? The same rule as debit_credits. */
export function canDebit(l: Licence | null, device: string, n = 1, now = Date.now()): boolean {
  return canBind(l, device, now) === true && !!l && l.devices.includes(device) && l.credits >= n;
}

/** What the device is told: never the hash, never other devices. */
export function publicView(l: Licence) {
  return { kind: l.kind, packs: l.packs, credits: l.credits, devices: l.devices.length, maxDevices: l.max_devices, expiresAt: l.expires_at, revoked: l.revoked };
}
