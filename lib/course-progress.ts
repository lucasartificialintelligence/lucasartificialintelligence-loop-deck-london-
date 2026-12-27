/**
 * Finishing the course (27 Dec, the owner: "completely clear… how much of the course they need to finish, how much
 * percentage… and then they go and get their stars or their course requirement in their personal library").
 *
 * One rule, said the same way everywhere:
 *   - A course is the activities on its course map: 5 stages, A1 to C1.
 *   - Do 80% of a stage's activities and its stage badge goes into your library.
 *   - All 5 stage badges = the course trophy.
 * Everything else (extra labs, podcasts, films…) still earns stars, but isn't needed for badges. Done = finished on
 * this phone (lib/where doneSteps). Badges are this phone's own record, never a certificate, and never taken away:
 * the date each was first earned is kept (BADGES_KEY), so a badge stays even if records are later trimmed.
 */
import { COURSE_MAP, type Stage } from "@/content/course-map";

export const PASS = 0.8;
export const BADGES_KEY = "loopdeck.course-badges";

export type StageProgress = { id: string; cefr: string; title: { en: string; es: string }; total: number; done: number; pct: number; need: number; left: number; complete: boolean };
export type CourseProgress = { course: "en" | "es"; stages: StageProgress[]; total: number; done: number; pct: number; badges: number; trophy: boolean; next: StageProgress | null };

const hrefsOf = (s: Stage) => [...new Set(s.cando.flatMap((d) => d.links.map((l) => l.href)))];

/** Every activity a course counts, for doneSteps. */
export const courseHrefs = (course: "en" | "es") => [...new Set(COURSE_MAP[course].flatMap(hrefsOf))];

/** Pure: progress from the set of finished activities, plus badges already earned (they never go away). */
export function courseProgress(course: "en" | "es", done: Set<string>, earned: Record<string, string> = {}): CourseProgress {
  const stages = COURSE_MAP[course].map((s): StageProgress => {
    const hs = hrefsOf(s);
    const d = hs.filter((h) => done.has(h)).length;
    const need = Math.ceil(hs.length * PASS);
    const complete = d >= need || !!earned[`${course}:${s.id}`];
    return { id: s.id, cefr: s.cefr, title: s.title, total: hs.length, done: d, pct: hs.length ? Math.round((d / hs.length) * 100) : 0, need, left: Math.max(0, need - d), complete };
  });
  const total = stages.reduce((a, s) => a + s.total, 0);
  const d = stages.reduce((a, s) => a + s.done, 0);
  const badges = stages.filter((s) => s.complete).length;
  return { course, stages, total, done: d, pct: total ? Math.round((d / total) * 100) : 0, badges, trophy: badges === stages.length, next: stages.find((s) => !s.complete) ?? null };
}

/** Badges newly earned since last time (to record their date and celebrate once). */
export function newBadges(p: CourseProgress, earned: Record<string, string>): string[] {
  const keys = p.stages.filter((s) => s.complete).map((s) => `${p.course}:${s.id}`);
  if (p.trophy) keys.push(`${p.course}:trophy`);
  return keys.filter((k) => !earned[k]);
}

export function readBadges(): Record<string, string> {
  try {
    const v = JSON.parse(localStorage.getItem(BADGES_KEY) || "{}") as Record<string, string>;
    return v && typeof v === "object" ? v : {};
  } catch {
    return {};
  }
}

export function saveBadges(keys: string[], now = new Date().toISOString()): Record<string, string> {
  const b = readBadges();
  for (const k of keys) b[k] ??= now;
  try {
    localStorage.setItem(BADGES_KEY, JSON.stringify(b));
  } catch {
    /* private mode */
  }
  return b;
}
