/**
 * What this device has bought (19 Dec): the licence key and what it unlocks, kept on the device only (and so inside its
 * .loopdeck backup, which copies every loopdeck.* value). The device id here is made for licences alone, separate from
 * the id used for shared scores, so a purchase can never be tied to anyone's scores.
 */
export type Entitlement = { key: string; kind: "solo" | "cohort_admin" | "student_voucher"; packs: string[]; credits: number; checkedAt: string };

const LIC = "loopdeck.licence";
const DEV = "loopdeck.licdevice";

const read = <T,>(k: string): T | null => {
  try {
    const v = localStorage.getItem(k);
    return v ? (JSON.parse(v) as T) : null;
  } catch {
    return null;
  }
};
const write = (k: string, v: unknown) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* private mode or full: the key still works for this visit */
  }
};

export function licenceDevice(): string {
  let id = read<string>(DEV);
  if (!id) {
    id = crypto.randomUUID();
    write(DEV, id);
  }
  return id;
}

export const loadEntitlement = (): Entitlement | null => (typeof localStorage === "undefined" ? null : read<Entitlement>(LIC));
export const saveEntitlement = (e: Entitlement) => write(LIC, e);
export function clearEntitlement() {
  try {
    localStorage.removeItem(LIC);
  } catch {
    /* nothing to do */
  }
}

export const hasPack = (id: string, e = loadEntitlement()) => !!e && e.packs.includes(id);
export const hasCredits = (min = 1, e = loadEntitlement()) => !!e && e.credits >= min;

type View = { kind: Entitlement["kind"]; packs: string[]; credits: number };

/** Use a key on this device. Returns the entitlement, or why not ("unknown" | "revoked" | "expired" | "full" | "off"). */
export async function activateKey(key: string): Promise<Entitlement | string> {
  const r = await fetch("/api/entitlements/activate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ key, device: licenceDevice() }) }).catch(() => null);
  if (!r) return "network";
  const j = (await r.json().catch(() => ({}))) as View & { error?: string };
  if (!r.ok) return j.error || "unknown";
  const e: Entitlement = { key, kind: j.kind, packs: j.packs, credits: j.credits, checkedAt: new Date().toISOString() };
  saveEntitlement(e);
  return e;
}

/** Fresh credits and packs from the server (after a top-up, or to show the badge). Keeps the cached copy if offline. */
export async function refreshEntitlement(): Promise<Entitlement | null> {
  const e = loadEntitlement();
  if (!e) return null;
  const r = await fetch("/api/entitlements/status", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ key: e.key, device: licenceDevice() }) }).catch(() => null);
  if (!r || !r.ok) return e;
  const j = (await r.json()) as View;
  const next = { ...e, kind: j.kind, packs: j.packs, credits: j.credits, checkedAt: new Date().toISOString() };
  saveEntitlement(next);
  return next;
}

/** The headers a metered request carries (London Mate). Empty when nothing's bought. */
export function meterHeaders(): Record<string, string> {
  const e = loadEntitlement();
  return e ? { "x-licence-key": e.key, "x-device": licenceDevice() } : {};
}

/** After a metered reply: the credits left, as the server counted them. */
export function noteCredits(n: number | undefined) {
  const e = loadEntitlement();
  if (e && typeof n === "number") saveEntitlement({ ...e, credits: n });
}
