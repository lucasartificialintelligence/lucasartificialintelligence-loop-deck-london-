/**
 * The level report (27 Dec, the owner: "a report to show how they did, percentage-wise, and what percentage they need
 * to complete to get the next level… what else they need to do and how they need to improve").
 *
 * For each stage of the course map (A1 to C1) it puts two numbers side by side:
 *   done      the share of the stage's activities finished (the badge needs 80%: lib/course-progress)
 *   accuracy  the average score on the lessons in that stage that have scores (aim: 75%, the module pass mark)
 * and from them: the estimated level (the highest stage with its badge), what the next level still needs (activities
 * left, which ones), and what to improve (the goals not started, the lessons scored lowest). Pure, so it's tested.
 * It's Loop Deck's estimate from this phone's own records, never a certificate.
 */
import { COURSE_MAP } from "@/content/course-map";
import { CALIBRATION } from "@/lib/calibration";
import { courseProgress, PASS, type CourseProgress } from "@/lib/course-progress";
import { ALL_LESSONS } from "@/lib/lessons-list";
import { ES_ALL } from "@/content/spanish";

/** Rough minutes for one activity (27 Dec, time to the badge): a lesson's own minutes, else a typical length by kind. */
const LESSON_MIN = new Map<string, number>([...ALL_LESSONS.map((l) => [l.id, l.minutes ?? 8] as [string, number]), ...ES_ALL.map((l) => [l.id, l.minutes] as [string, number])]);
export function minutesFor(href: string): number {
  const p = href.split("?")[0]!;
  const id = /^\/(lesson|spanish)\/([\w-]+)$/.exec(p)?.[2];
  if (id) return LESSON_MIN.get(id) ?? 8;
  if (p.startsWith("/cine/")) return 4;
  if (/^\/(sounds|alphabet)\//.test(p)) return 5;
  if (p.startsWith("/roleplay/")) return 6;
  if (p.startsWith("/classroom/")) return 10;
  if (/^\/(chapters|cuentos|podcasts|leer)/.test(p)) return 6;
  return 5;
}

export const AIM = CALIBRATION.modulePass;

/** lessonId → scores (0–100), from either course's saved attempts. */
export type Scores = Map<string, number[]>;

export type GoalRow = { id: string; goal: { en: string; es: string }; done: number; total: number; next: { href: string; label: { en: string; es: string } } | null };
export type WeakLesson = { href: string; label: { en: string; es: string }; avg: number; tries: number };
export type StageReport = {
  id: string;
  cefr: string;
  title: { en: string; es: string };
  done: number;
  total: number;
  pct: number;
  need: number;
  left: number;
  badge: boolean;
  accuracy: number | null;
  scored: number;
  goals: GoalRow[];
  weak: WeakLesson[];
  todo: { href: string; label: { en: string; es: string } }[];
  /** 27 Dec: the quickest activities first, and roughly how long the badge still takes (minutes). */
  quick: { href: string; label: { en: string; es: string }; min: number }[];
  minutesLeft: number;
  /** What's holding the badge back: doing more ("volume"), the scores ("accuracy"), both, or nothing. */
  blocker: "volume" | "accuracy" | "both" | "none";
};
export type LevelReport = {
  course: "en" | "es";
  level: string | null;
  next: StageReport | null;
  stages: StageReport[];
  progress: CourseProgress;
  accuracy: number | null;
  /** How many scored answers the report is built on, and the newest one's date (27 Dec: sample size and recency). */
  answers: number;
  lastAt: string | null;
  /** The weakest thing to work on: the lowest-scoring lesson anywhere, else the least-started skill of the next stage. */
  weakest: { label: { en: string; es: string }; href: string | null; why: "score" | "unstarted"; avg?: number } | null;
};

const lessonIdOf = (href: string) => /^\/(lesson|spanish)\/([\w-]+)$/.exec(href.split("?")[0]!)?.[2] ?? null;
const mean = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : null);

export function levelReport(course: "en" | "es", done: Set<string>, scores: Scores, earned: Record<string, string> = {}, lastAt: string | null = null): LevelReport {
  const progress = courseProgress(course, done, earned);
  const stages = COURSE_MAP[course].map((s, i): StageReport => {
    const sp = progress.stages[i]!;
    const links = s.cando.flatMap((d) => d.links);
    const uniq = [...new Map(links.map((l) => [l.href, l])).values()];
    const stageScores: number[] = [];
    const weak: WeakLesson[] = [];
    for (const l of uniq) {
      const id = lessonIdOf(l.href);
      const xs = id ? (scores.get(id) ?? []) : [];
      if (!xs.length) continue;
      stageScores.push(...xs);
      const avg = mean(xs)!;
      if (avg < AIM) weak.push({ href: l.href, label: l.label, avg, tries: xs.length });
    }
    weak.sort((a, b) => a.avg - b.avg);
    const goals = s.cando.map((d) => ({ id: d.id, goal: d.goal, done: d.links.filter((l) => done.has(l.href)).length, total: d.links.length, next: d.links.find((l) => !done.has(l.href)) ?? null }));
    // What to do next: one unfinished activity from each goal first (spread the skills), then the rest.
    const firstPass = goals.flatMap((g) => (g.next ? [g.next] : []));
    const rest = uniq.filter((l) => !done.has(l.href) && !firstPass.some((f) => f.href === l.href));
    return {
      id: s.id,
      cefr: s.cefr,
      title: s.title,
      done: sp.done,
      total: sp.total,
      pct: sp.pct,
      need: sp.need,
      left: sp.left,
      badge: sp.complete,
      accuracy: mean(stageScores),
      scored: stageScores.length,
      goals,
      weak: weak.slice(0, 3),
      todo: [...firstPass, ...rest].slice(0, Math.max(sp.left, 3)),
      quick: [...firstPass, ...rest].map((l) => ({ ...l, min: minutesFor(l.href) })).sort((a, b) => a.min - b.min).slice(0, 3),
      minutesLeft: [...firstPass, ...rest]
        .map((l) => minutesFor(l.href))
        .sort((a, b) => a - b)
        .slice(0, sp.left)
        .reduce((a, b) => a + b, 0),
      blocker: (() => {
        const low = mean(stageScores) !== null && mean(stageScores)! < AIM;
        return sp.complete ? (low ? "accuracy" : "none") : low ? "both" : "volume";
      })(),
    };
  });
  let lastBadge = -1;
  for (let i = 0; i < stages.length; i++) if (stages[i]!.badge) lastBadge = i;
  const all = [...scores.values()].flat();
  const next = stages.find((s) => !s.badge) ?? null;
  const worst = stages.flatMap((s) => s.weak).sort((a, b) => a.avg - b.avg)[0];
  const unstarted = next?.goals.find((g) => g.done === 0);
  const weakest = worst ? { label: worst.label, href: worst.href, why: "score" as const, avg: worst.avg } : unstarted ? { label: unstarted.goal, href: unstarted.next?.href ?? null, why: "unstarted" as const } : null;
  return { course, level: lastBadge >= 0 ? stages[lastBadge]!.cefr : null, next, stages, progress, accuracy: mean(all), answers: all.length, lastAt, weakest };
}

/** A one-line verdict for a stage, in the screen's language. */
export function verdict(s: StageReport, ui: "en" | "es"): string {
  const pass = Math.round(PASS * 100);
  const accOk = s.accuracy === null || s.accuracy >= AIM;
  if (s.badge && accOk) return ui === "en" ? "Stage done. Well done." : "Etapa hecha. ¡Muy bien!";
  if (s.badge) return ui === "en" ? `Stage done, but your scores average ${s.accuracy}%: go back over the lessons below to reach ${AIM}%.` : `Etapa hecha, pero tu nota media es ${s.accuracy} %: repasa las lecciones de abajo para llegar al ${AIM} %.`;
  if (s.done === 0) return ui === "en" ? `Not started. The badge needs ${s.need} of the ${s.total} activities (${pass}%, rounded up).` : `Sin empezar. La insignia pide ${s.need} de las ${s.total} actividades (el ${pass} %, redondeando hacia arriba).`;
  // 27 Dec (Gemini): say the score goal is met, so the learner knows the only thing left is doing more.
  const met = s.accuracy !== null && s.accuracy >= AIM;
  return ui === "en"
    ? `${s.done} done, ${s.need} needed: ${s.left} more ${s.left === 1 ? "activity" : "activities"} for the badge.${met ? ` Your scores are on target (${s.accuracy}%): just keep going.` : accOk ? "" : ` Scores average ${s.accuracy}%: aim for ${AIM}%.`}`
    : `${s.done} hechas, se necesitan ${s.need}: faltan ${s.left} ${s.left === 1 ? "actividad" : "actividades"} para la insignia.${met ? ` Tus notas van bien (${s.accuracy} %): solo te queda seguir.` : accOk ? "" : ` Nota media ${s.accuracy} %: apunta al ${AIM} %.`}`;
}

/** "~35 min": rounded to 5, never under 5. */
export const aboutMinutes = (m: number) => Math.max(5, Math.round(m / 5) * 5);

/** The one headline: the single thing standing between the learner and the next badge. */
export function headline(r: LevelReport, ui: "en" | "es"): string {
  const s = r.next;
  const en = ui === "en";
  if (!s) return en ? "Every stage done: you've finished the course." : "Todas las etapas hechas: has terminado el curso.";
  const t = aboutMinutes(s.minutesLeft);
  if (s.blocker === "both")
    return en ? `${s.left} more activities to unlock ${s.cefr} (about ${t} min), and lift your scores to ${AIM}%` : `${s.left} actividades más para desbloquear ${s.cefr} (unos ${t} min), y sube tus notas al ${AIM} %`;
  return en ? `${s.left} more ${s.left === 1 ? "activity" : "activities"} to unlock ${s.cefr} · about ${t} min` : `${s.left} ${s.left === 1 ? "actividad más" : "actividades más"} para desbloquear ${s.cefr} · unos ${t} min`;
}
