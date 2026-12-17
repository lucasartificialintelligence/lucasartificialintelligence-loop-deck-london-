/**
 * Clutch phrases (the owner, 17 Dec: "let learners bookmark the phrases they know they'll need in real life"): pinned
 * from the scenes with a ☆, kept on this device, practised on /frases with the from-memory drill.
 */
export type Clutch = { lang: "en" | "es"; say: string; means: string; from?: string };
const KEY = "loopdeck.clutch";

export function loadClutch(): Clutch[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]") as Clutch[];
  } catch {
    return [];
  }
}
const save = (xs: Clutch[]) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(xs.slice(-60)));
  } catch {
    /* private mode */
  }
};
export const isPinned = (xs: Clutch[], lang: "en" | "es", say: string) => xs.some((x) => x.lang === lang && x.say === say);
/** Pin or unpin; returns the new list. */
export function toggleClutch(c: Clutch, xs = loadClutch()): Clutch[] {
  const next = isPinned(xs, c.lang, c.say) ? xs.filter((x) => !(x.lang === c.lang && x.say === c.say)) : [...xs, c];
  save(next);
  return next;
}
