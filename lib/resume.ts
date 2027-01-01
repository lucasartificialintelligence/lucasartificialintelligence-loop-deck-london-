/**
 * Resume everywhere (26 Dec, #32). Lessons already pick up where you stopped (loopdeck.resume.<lesson>); films, story
 * chapters, storybooks and natural conversations now do too, and Today shows the last thing you were in the middle of.
 * One small record on this phone: the page, a place in it, a label and when.
 */
export const PLACES_KEY = "loopdeck.places";
export type Place = { at: number; label: string; when: string; /** 1 Jan 2027: the exact phrase and its last score, for the resume card. */ phrase?: string; phraseId?: string; score?: number };

function all(): Record<string, Place> {
  try {
    return JSON.parse(localStorage.getItem(PLACES_KEY) || "{}") as Record<string, Place>;
  } catch {
    return {};
  }
}
/** Remember where you are on this page. A place of 0 (the start) or a finished item clears it. */
export function savePlace(path: string, at: number, label: string, finished = false, extra: Pick<Place, "phrase" | "phraseId" | "score"> = {}): void {
  try {
    const a = all();
    if (finished || at <= 0) delete a[path];
    else a[path] = { at, label, when: new Date().toISOString(), ...extra };
    const keep = Object.entries(a).sort((x, y) => y[1].when.localeCompare(x[1].when)).slice(0, 30);
    localStorage.setItem(PLACES_KEY, JSON.stringify(Object.fromEntries(keep)));
  } catch {
    /* private mode */
  }
}
export const readPlace = (path: string): Place | null => all()[path] ?? null;
/** The most recent unfinished thing on this course, for Today. */
export function lastPlace(course: "en" | "es"): ({ path: string } & Place) | null {
  const es = (p: string) => /[?&]c=es\b/.test(p) || /\/(es_|spanish\/)/.test(p);
  const list = Object.entries(all())
    .filter(([p]) => (course === "es" ? es(p) : !es(p)))
    .sort((x, y) => y[1].when.localeCompare(x[1].when));
  return list[0] ? { path: list[0][0], ...list[0][1] } : null;
}
export const here = () => `${location.pathname}${location.search}`;
