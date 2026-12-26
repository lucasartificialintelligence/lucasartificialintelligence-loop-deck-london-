/**
 * The weekly check (26 Dec, #6): five minutes, mixed. Six lines to say — from the Classroom lessons and films you did
 * this week, then your review queue, then your current stage — and one "Can you now…?" goal to rate yourself on.
 * Results stay on this phone as a small weekly history.
 */
import { lessonsFor } from "@/content/classroom";
import { FILMS } from "@/content/films";
import { COURSE_MAP } from "@/content/course-map";
import type { Card } from "@/lib/review";

export type WItem = { prompt: string; model: string; from: string; href: string };
export type WeekRecord = { week: string; right: number; of: number; goal?: string; can?: "yes" | "nearly" | "not yet" };
export const WEEKLY_KEY = (c: "en" | "es") => `loopdeck.weekly.${c}`;
const DAY = 86_400_000;

/** Monday of this week, as YYYY-MM-DD. */
export function weekOf(now = Date.now()): string {
  const d = new Date(now);
  const back = (d.getUTCDay() + 6) % 7;
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - back)).toISOString().slice(0, 10);
}

/** A small deterministic shuffle so the same week gives the same check. */
function mix<T>(xs: T[], seed: number): T[] {
  const a = [...xs];
  let s = seed || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

export function pickWeekly(course: "en" | "es", rec: { classroom: Record<string, string>; films: Record<string, { watched?: string }>; cards: Card[]; stage: number }, now = Date.now(), n = 6): WItem[] {
  const since = now - 7 * DAY;
  const seed = Number(weekOf(now).replace(/-/g, "")) % 100000;
  const q = course === "es" ? "?c=es" : "";
  const recent: WItem[] = [];
  for (const l of lessonsFor(course)) {
    const at = rec.classroom[l.id];
    if (!at || Date.parse(at) < since) continue;
    const ok = (col: number) => !l.sayCols || l.sayCols.includes(col);
    l.board.forEach((c, i) => ok(i) && c.rows.forEach((r) => recent.push({ prompt: r.tr, model: r.t, from: l.title, href: `/classroom/${l.id}` })));
  }
  for (const f of FILMS.filter((x) => x.lang === course)) {
    const at = rec.films[f.id]?.watched;
    if (at && Date.parse(at) >= since) f.phrases.forEach((p) => recent.push({ prompt: p.meaning, model: p.phrase, from: f.title, href: `/cine/${f.id}${q}` }));
  }
  const queue: WItem[] = rec.cards.filter((c) => c.course === course).map((c) => ({ prompt: c.prompt, model: c.model, from: c.from, href: c.href }));
  // The current stage's Classroom lessons, as a fallback when little was done this week.
  const stageIds = new Set(COURSE_MAP[course][rec.stage]!.cando.flatMap((d) => d.links.map((l) => l.href.split("?")[0]!)));
  const stage: WItem[] = [];
  for (const l of lessonsFor(course).filter((x) => stageIds.has(`/classroom/${x.id}`))) l.board.forEach((c, i) => (!l.sayCols || l.sayCols.includes(i)) && c.rows.forEach((r) => stage.push({ prompt: r.tr, model: r.t, from: l.title, href: `/classroom/${l.id}` })));
  const out: WItem[] = [];
  const seen = new Set<string>();
  const take = (xs: WItem[], k: number) => {
    for (const x of mix(xs, seed)) {
      if (out.length >= n || k <= 0) return;
      if (seen.has(x.model)) continue;
      seen.add(x.model);
      out.push(x);
      k--;
    }
  };
  take(recent, 3);
  take(queue, 2);
  take(stage, n);
  take(recent, n);
  take(queue, n);
  // Higher stages have few Classroom lessons: top up from the whole course.
  if (out.length < n) take(lessonsFor(course).flatMap((l) => l.board.flatMap((c, i) => (!l.sayCols || l.sayCols.includes(i) ? c.rows.map((r) => ({ prompt: r.tr, model: r.t, from: l.title, href: `/classroom/${l.id}` })) : []))), n);
  return out;
}

export function readWeeks(c: "en" | "es"): WeekRecord[] {
  try {
    return JSON.parse(localStorage.getItem(WEEKLY_KEY(c)) || "[]") as WeekRecord[];
  } catch {
    return [];
  }
}
export function saveWeek(c: "en" | "es", r: WeekRecord): void {
  try {
    const all = readWeeks(c).filter((x) => x.week !== r.week);
    localStorage.setItem(WEEKLY_KEY(c), JSON.stringify([...all, r].slice(-26)));
  } catch {
    /* private mode */
  }
}
