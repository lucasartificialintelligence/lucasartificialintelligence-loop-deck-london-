/**
 * Country-pack progress on this device only (31 Dec, language packs #30–32): which packs you've completed (their boss
 * level passed) and where you're going. Stored in localStorage; nothing leaves the phone.
 */
import type { Country } from "@/lib/audio";

export const PACKS_KEY = "loopdeck.packs";
export const DEST_KEY = "loopdeck.destination";

const get = <X,>(k: string, d: X): X => {
  try {
    return (JSON.parse(localStorage.getItem(k) || "null") as X) ?? d;
  } catch {
    return d;
  }
};
const put = (k: string, v: unknown) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage full or blocked: progress just isn't kept */
  }
};

export const readPacks = (): Partial<Record<Country, string>> => get(PACKS_KEY, {});
export function markPack(id: Country, at = new Date().toISOString()) {
  const all = readPacks();
  if (!all[id]) put(PACKS_KEY, { ...all, [id]: at });
}
export const readDestination = (): Country | "" => get<Country | "">(DEST_KEY, "");
export const saveDestination = (id: Country | "") => put(DEST_KEY, id);
