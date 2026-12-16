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
