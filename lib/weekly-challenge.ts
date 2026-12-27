/**
 * The weekly challenge (27 Dec, growth #6): one set of 60-second sentences per course per week, the same for everyone,
 * so friends can compare. Weeks are ISO weeks (Monday to Sunday, UK time is close enough). The best score is kept on
 * the phone only. A friend's challenge link carries just the week and their number: nothing about them.
 */
export const BEST_KEY = "loopdeck.week-best";

/** "2027-W01": the ISO week of a date. */
export function weekId(d = new Date()): string {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const y = t.getUTCFullYear();
  const w = Math.ceil(((t.getTime() - Date.UTC(y, 0, 1)) / 86400000 + 1) / 7);
  return `${y}-W${String(w).padStart(2, "0")}`;
}

/** The week's shuffle seed for a course: the same on every phone. */
export function weekSeed(week: string, course: "en" | "es"): number {
  let h = 2166136261;
  for (const c of `${week}|${course}|loopdeck`) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return (h >>> 0) % 2147483646 || 1;
}

export type Bests = Record<string, number>;

/** Record a score; returns the week's best on this phone (old or new) and whether this one beat it. */
export function recordBest(bests: Bests, key: string, score: number): { bests: Bests; best: number; beat: boolean } {
  const old = bests[key] ?? -1;
  const beat = score > old;
  const next = beat ? { ...bests, [key]: score } : bests;
  // Keep the last 12 weeks only.
  const keys = Object.keys(next).sort().slice(-24);
  return { bests: Object.fromEntries(keys.map((k) => [k, next[k]!])), best: Math.max(old, score), beat };
}

/** A friend's challenge from the address: ?reto=14&w=2027-W01. Null if it isn't a valid one. */
export function readChallenge(q: URLSearchParams): { n: number; week: string } | null {
  const n = Number(q.get("reto"));
  const week = q.get("w") ?? "";
  if (!Number.isInteger(n) || n < 0 || n > 60 || !/^\d{4}-W\d{2}$/.test(week)) return null;
  return { n, week };
}

/** The link that opens the same challenge, with this score to beat. */
export function challengeLink(origin: string, course: "en" | "es", week: string, n: number): string {
  return `${origin}/sesenta?${course === "es" ? "c=es&" : ""}semana=1&reto=${n}&w=${week}`;
}

/** "week of 21 Dec" / "semana del 21 dic": what people see instead of "2026-W52". */
export function weekLabel(week: string, ui: "en" | "es"): string {
  const m = /^(\d{4})-W(\d{2})$/.exec(week);
  if (!m) return week;
  const y = Number(m[1]);
  const w = Number(m[2]);
  const jan4 = new Date(Date.UTC(y, 0, 4));
  const monday = new Date(jan4.getTime() - ((jan4.getUTCDay() || 7) - 1) * 86400000 + (w - 1) * 7 * 86400000);
  const d = monday.getUTCDate();
  const months = ui === "en" ? ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] : ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  return ui === "en" ? `week of ${d} ${months[monday.getUTCMonth()]}` : `semana del ${d} ${months[monday.getUTCMonth()]}`;
}
