/**
 * Every pass mark and weight in one place, so they can be tuned against real learners (the studio's calibration page,
 * /studio/calibrate, suggests new values from learners you label as beginner, intermediate or fluent). Starting
 * values, not yet calibrated: the aim is that a genuinely ready speaker lands at 80% or more and a beginner at 35–50%.
 */
export const CALIBRATION = {
  /** A module is passed at this average over at least three lines. */
  modulePass: 75,
  /** Checkpoints, street tests and weekly/monthly tests. */
  checkPass: 70,
  /** The default goal pass mark (the learner can change theirs). */
  goalPass: 80,
  /** The readiness index: how much each meter counts. */
  weights: { speaking: 0.35, ear: 0.3, rhythm: 0.15, habits: 0.2 },
  /** Calibrated against real learners yet? */
  calibrated: false,
} as const;

export type Level = "beginner" | "intermediate" | "fluent";
export type DeviceRow = { device: string; index: number | null; meters: { speaking: number | null; rhythm: number | null; ear: number | null; habits: number | null }; attempts: number };

/**
 * From learners the owner has labelled, suggest a goal pass mark and readiness weights:
 *   pass      just under the weakest fluent speaker's index (so every ready speaker passes), and never below the
 *             strongest beginner's (so no beginner does)
 *   weights   each meter weighted by how well it separates fluent speakers from beginners
 * Needs at least one beginner and one fluent learner with an index.
 */
export function suggest(rows: (DeviceRow & { level?: Level })[]): { pass: number; weights: Record<keyof DeviceRow["meters"], number>; beginnerAvg: number | null; fluentMin: number | null; note: string } | null {
  const of = (l: Level) => rows.filter((r) => r.level === l && r.index !== null);
  const beg = of("beginner");
  const flu = of("fluent");
  if (!beg.length || !flu.length) return null;
  const fluentMin = Math.min(...flu.map((r) => r.index!));
  const begMax = Math.max(...beg.map((r) => r.index!));
  const beginnerAvg = Math.round(beg.reduce((s, r) => s + r.index!, 0) / beg.length);
  const pass = Math.max(begMax + 1, Math.min(fluentMin - 2, 95));
  const keys = ["speaking", "ear", "rhythm", "habits"] as const;
  const gap = keys.map((k) => {
    const mean = (xs: (number | null)[]) => {
      const v = xs.filter((x): x is number => x !== null);
      return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
    };
    const f = mean(flu.map((r) => r.meters[k]));
    const b = mean(beg.map((r) => r.meters[k]));
    return f === null || b === null ? 0 : Math.max(0, f - b);
  });
  const total = gap.reduce((a, b) => a + b, 0);
  const weights = Object.fromEntries(keys.map((k, i) => [k, total ? Math.round((gap[i]! / total) * 100) / 100 : CALIBRATION.weights[k]])) as Record<(typeof keys)[number], number>;
  const note = begMax >= fluentMin ? "Some beginners score as high as fluent speakers: the scoring can't tell them apart yet; more lines per learner will help." : `Beginners average ${beginnerAvg}%; the weakest fluent speaker scores ${fluentMin}%.`;
  return { pass, weights, beginnerAvg, fluentMin, note };
}
