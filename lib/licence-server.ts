/**
 * The database side of licences (19 Dec). Server only. Everything is off unless PAYMENTS_ON is "1", Stripe's keys are
 * set and Supabase is set up: then and only then do purchases, activation and metered AI work. Tables and the atomic
 * functions are in supabase/schema.sql (licences, licence_claims, stripe_events, activate_licence, debit_credits…).
 */
import { admin, ipOf } from "./supabase";
import { grantFor, hashKey, newKey, publicView, tidyKey, type Licence } from "./licence";
import { paidOn } from "./paid";

export function paymentsOn(): boolean {
  return paidOn() && process.env.PAYMENTS_ON === "1" && !!process.env.STRIPE_SECRET_KEY && !!process.env.STRIPE_WEBHOOK_SECRET && !!admin();
}

/** A per-instance brake on guessing keys or session ids: `max` tries per address per window. */
const hits = new Map<string, number[]>();
export function tooMany(req: Request, bucket: string, max = 20, windowMs = 15 * 60_000): boolean {
  const k = `${bucket}:${ipOf(req)}`;
  const now = Date.now();
  const recent = (hits.get(k) || []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(k, recent);
  if (hits.size > 10000) hits.clear();
  return recent.length > max;
}

export async function findLicence(key: string): Promise<Licence | null> {
  const db = admin();
  if (!db) return null;
  const { data } = await db.from("licences").select("*").eq("key_hash", await hashKey(key)).maybeSingle();
  return (data as Licence) ?? null;
}

/**
 * A completed checkout. Idempotent: a Stripe retry of the same event, or a second event for the same session, changes
 * nothing. Returns false when it should be retried (the database didn't take it).
 */
export async function fulfil(eventId: string, session: { id: string; metadata?: Record<string, string> | null }): Promise<boolean> {
  const db = admin();
  if (!db) return false;
  const first = await db.from("stripe_events").insert({ id: eventId });
  if (first.error) return first.error.code === "23505"; // already handled
  const undo = async () => (await db.from("stripe_events").delete().eq("id", eventId), false);
  const sku = session.metadata?.sku ?? "";
  const g = grantFor(sku);
  if (!g) return true; // not ours to fulfil (or a pack that was removed): acknowledge, do nothing
  const already = await db.from("licence_claims").select("session_id").eq("session_id", session.id).maybeSingle();
  if (already.data) return true;
  if (g.kind === "topup") {
    const target = session.metadata?.target_hash;
    if (target) {
      const r = await db.rpc("add_credits", { p_hash: target, p_n: g.credits });
      if (r.error) return undo();
      if (r.data !== null) {
        await db.from("licence_claims").insert({ session_id: session.id, keys: { topup: g.credits } });
        return true;
      }
    }
    // No key to top up (or it's gone): a new credits-only key.
    const key = newKey("solo");
    const ins = await db.from("licences").insert({ key_hash: await hashKey(key), kind: "solo", packs: [], credits: g.credits, max_devices: 3, devices: [], stripe_session: session.id });
    if (ins.error) return ins.error.code === "23505" ? true : undo();
    await db.from("licence_claims").insert({ session_id: session.id, keys: { key } });
    return true;
  }
  if (g.kind === "solo") {
    const key = newKey("solo");
    const ins = await db.from("licences").insert({ key_hash: await hashKey(key), kind: "solo", packs: g.packs, credits: g.credits, max_devices: g.maxDevices, devices: [], stripe_session: session.id });
    if (ins.error) return ins.error.code === "23505" ? true : undo();
    await db.from("licence_claims").insert({ session_id: session.id, keys: { key } });
    return true;
  }
  // A cohort: one tutor key and a seat key per pupil. Pupils get the packs, one device each, and no AI credits.
  const adminKey = newKey("cohort_admin");
  const adminHash = await hashKey(adminKey);
  const seats = Array.from({ length: g.seats }, () => newKey("student_voucher"));
  const insA = await db.from("licences").insert({ key_hash: adminHash, kind: "cohort_admin", packs: g.packs, credits: 0, max_devices: 3, devices: [], voucher_codes: seats, stripe_session: session.id });
  if (insA.error) return insA.error.code === "23505" ? true : undo();
  const rows = await Promise.all(seats.map(async (s) => ({ key_hash: await hashKey(s), kind: "student_voucher", packs: g.packs, credits: 0, max_devices: 1, devices: [], parent_hash: adminHash })));
  const insS = await db.from("licences").insert(rows);
  if (insS.error) return (await db.from("licences").delete().eq("key_hash", adminHash), undo());
  await db.from("licence_claims").insert({ session_id: session.id, keys: { key: adminKey, seats: seats.length } });
  return true;
}

/** The key(s) for a checkout that has just finished, for the /unlock page. Kept for 48 hours, then deleted. */
export async function claim(sessionId: string): Promise<{ key?: string; topup?: number; seats?: number } | null> {
  const db = admin();
  if (!db) return null;
  await db.from("licence_claims").delete().lt("created_at", new Date(Date.now() - 48 * 3600_000).toISOString());
  const { data } = await db.from("licence_claims").select("keys").eq("session_id", sessionId).maybeSingle();
  return (data?.keys as { key?: string; topup?: number; seats?: number }) ?? null;
}

/** Use a key on this device (atomic: the device cap can't be beaten by two devices at once). */
export async function activate(key: string, device: string) {
  const db = admin();
  if (!db) return { ok: false as const, why: "off" };
  const { data, error } = await db.rpc("activate_licence", { p_hash: await hashKey(key), p_device: device });
  const row = (Array.isArray(data) ? data[0] : data) as Licence | null;
  if (!error && row) return { ok: true as const, licence: publicView(row) };
  const l = await findLicence(key);
  return { ok: false as const, why: !l ? "unknown" : l.revoked ? "revoked" : l.expires_at && Date.parse(l.expires_at) <= Date.now() ? "expired" : "full" };
}

/** Spend credits for one AI turn, atomically. Null: not enough credits (or not this device's key). */
export async function debit(key: string, device: string, n = 1): Promise<number | null> {
  const db = admin();
  if (!db) return null;
  const { data, error } = await db.rpc("debit_credits", { p_hash: await hashKey(tidyKey(key)), p_device: device, p_n: n });
  return error || data === null || data === undefined ? null : Number(data);
}

/** Give a credit back when the AI call failed, so nobody pays for a reply they didn't get. */
export async function refund(key: string, n = 1): Promise<void> {
  const db = admin();
  if (db) await db.rpc("add_credits", { p_hash: await hashKey(tidyKey(key)), p_n: n });
}

/** A tutor's cohort: the pupils' seat codes and how many are in use. Only for the cohort's own key. */
export async function cohort(key: string, device: string) {
  const l = await findLicence(key);
  if (!l || l.kind !== "cohort_admin" || l.revoked || !l.devices.includes(device)) return null;
  const db = admin()!;
  const { data } = await db.from("licences").select("key_hash, devices").eq("parent_hash", l.key_hash);
  const inUse = new Set((data ?? []).filter((r: { devices: string[] }) => r.devices.length > 0).map((r: { key_hash: string }) => r.key_hash));
  const seats = await Promise.all((l.voucher_codes ?? []).map(async (code) => ({ code, used: inUse.has(await hashKey(code)) })));
  return { seats, used: inUse.size, packs: l.packs };
}
