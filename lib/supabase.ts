import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/** Server only. Null when Supabase isn't set up yet: the app then runs on the built-in lessons and device voices. */
export function admin(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
}

export const STEMS_BUCKET = "stems";

/** The studio's PIN, compared in constant time. No PIN set means the studio is closed. */
export function pinOk(given: string | null | undefined): boolean {
  const want = process.env.STUDIO_PIN || "";
  const got = String(given || "");
  if (!want || got.length !== want.length) return false;
  let d = 0;
  for (let i = 0; i < want.length; i++) d |= want.charCodeAt(i) ^ got.charCodeAt(i);
  return d === 0;
}

/*
 * Brute-force brake for the studio PIN: ten wrong tries from one address in fifteen minutes locks it out for the rest of
 * that window. Per server instance (enough to make guessing a four-digit PIN impractical), with the comparison above in
 * constant time.
 */
const fails = new Map<string, number[]>();
const WINDOW = 15 * 60_000;
export function ipOf(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "?";
}
export function pinCheck(req: Request): boolean {
  const ip = ipOf(req);
  const now = Date.now();
  const recent = (fails.get(ip) || []).filter((t) => now - t < WINDOW);
  if (recent.length >= 10) return false;
  if (pinOk(req.headers.get("x-studio-pin"))) return true;
  recent.push(now);
  fails.set(ip, recent);
  if (fails.size > 5000) fails.clear();
  return false;
}

/** Minutes left on a lockout for this address, or 0 (1 Jan: the studio says so plainly). */
export function pinLockedFor(req: Request): number {
  const now = Date.now();
  const recent = (fails.get(ipOf(req)) || []).filter((t) => now - t < WINDOW);
  return recent.length >= 10 ? Math.max(1, Math.ceil((WINDOW - (now - recent[0]!)) / 60_000)) : 0;
}
/** The answer to a failed PIN check: «Locked for N minutes» after ten wrong tries, otherwise «Wrong PIN». */
export function pinFail(req: Request): Response {
  const m = pinLockedFor(req);
  return m
    ? Response.json({ error: `Locked for ${m} minute${m === 1 ? "" : "s"} after ten wrong PINs. Bloqueado ${m} min tras diez PIN incorrectos.` }, { status: 429 })
    : Response.json({ error: "Wrong PIN" }, { status: 401 });
}

/** A database call that gives up after `ms` (1.5 s by default): the app falls back to the built-in lessons. */
export async function within<T>(p: PromiseLike<T>, ms = 1500): Promise<T | null> {
  return Promise.race([Promise.resolve(p), new Promise<null>((r) => setTimeout(() => r(null), ms))]);
}
