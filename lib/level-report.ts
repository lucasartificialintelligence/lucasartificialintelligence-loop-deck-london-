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
};
export type LevelReport = { course: "en" | "es"; level: string | null; next: StageReport | null; stages: StageReport[]; progress: CourseProgress; accuracy: number | null };

const lessonIdOf = (href: string) => /^\/(lesson|spanish)\/([\w-]+)$/.exec(href.split("?")[0]!)?.[2] ?? null;
const mean = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : null);

export function levelReport(course: "en" | "es", done: Set<string>, scores: Scores, earned: Record<string, string> = {}): LevelReport {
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
    };
  });
  let lastBadge = -1;
  for (let i = 0; i < stages.length; i++) if (stages[i]!.badge) lastBadge = i;
  const all = [...scores.values()].flat();
  return { course, level: lastBadge >= 0 ? stages[lastBadge]!.cefr : null, next: stages.find((s) => !s.badge) ?? null, stages, progress, accuracy: mean(all) };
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
    ? `${s.done} of ${s.need} done: ${s.left} more ${s.left === 1 ? "activity" : "activities"} for the badge.${met ? ` Your scores are on target (${s.accuracy}%): just keep going.` : accOk ? "" : ` Scores average ${s.accuracy}%: aim for ${AIM}%.`}`
    : `${s.done} de ${s.need} hechas: faltan ${s.left} ${s.left === 1 ? "actividad" : "actividades"} para la insignia.${met ? ` Tus notas van bien (${s.accuracy} %): solo te queda seguir.` : accOk ? "" : ` Nota media ${s.accuracy} %: apunta al ${AIM} %.`}`;
}
