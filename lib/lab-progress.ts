/**
 * Progress for the labs (18 Dec, polish pass: the hot seat, Pass it on and the other C1–C2 labs never marked
 * themselves done, so their ✓, the skill rings and "Next up" never moved). One small record on this phone: which lab
 * pages you've finished an item in, and when. No words, no scores, nothing sent anywhere.
 */
export const LABS_KEY = "loopdeck.labs";
export type LabRecord = Record<string, { at: string; n: number }>;

/** The page a lab lives on, without the course: "/hotseat?c=es" → "/hotseat". */
export const labPath = (href: string) => href.split("?")[0]!;
/** Kept apart per course, so finishing the Spanish hot seat doesn't tick the English one. */
export const labKey = (href: string) => `${labPath(href)}${/[?&]c=es\b/.test(href) ? "?c=es" : ""}`;

export function readLabs(): LabRecord {
  try {
    return JSON.parse(localStorage.getItem(LABS_KEY) || "{}") as LabRecord;
  } catch {
    return {};
  }
}

/** Mark a lab item finished, from the page it's on (the current URL decides the course). */
export function markLab(href?: string): void {
  try {
    const h = href ?? `${location.pathname}${location.search}`;
    const all = readLabs();
    const k = labKey(h);
    all[k] = { at: new Date().toISOString(), n: (all[k]?.n ?? 0) + 1 };
    localStorage.setItem(LABS_KEY, JSON.stringify(all));
  } catch {
    /* private mode: nothing kept */
  }
}

/** The most recent lab, for "Pick up where you left off". */
export function lastLab(course: "en" | "es", rec: LabRecord = readLabs()): { href: string; at: string } | null {
  const mine = Object.entries(rec).filter(([k]) => (course === "es" ? k.endsWith("?c=es") : !k.endsWith("?c=es")));
  if (!mine.length) return null;
  mine.sort((a, b) => b[1].at.localeCompare(a[1].at));
  return { href: mine[0]![0], at: mine[0]![1].at };
}

/** "2 minutes ago", "yesterday", "3 days ago", in the learner's language. */
export function ago(iso: string, ui: "en" | "es", now = Date.now()): string {
  const m = Math.max(0, Math.round((now - Date.parse(iso)) / 60000));
  const h = Math.round(m / 60);
  const d = Math.round(h / 24);
  if (ui === "es") return m < 2 ? "ahora mismo" : m < 60 ? `hace ${m} min` : h < 24 ? `hace ${h} h` : d === 1 ? "ayer" : `hace ${d} días`;
  return m < 2 ? "just now" : m < 60 ? `${m} min ago` : h < 24 ? `${h} h ago` : d === 1 ? "yesterday" : `${d} days ago`;
}
