/**
 * Where to start, and how ready for London: worked out on the phone from the learner's own attempts, nothing sent.
 *
 *   placement  six spoken prompts (lesson "placement"): the first four cover modules 1–4, the last two modules 5–8 and a
 *              fast London line. Nail the first four → start at module 5; nail all six → module 9.
 *   readiness  four numbers for the radar, each from at least three attempts:
 *                comprehension  decoding fast London lines, anchor hunts and contrast pairs
 *                rhythmFlow     pace without gaps, and stressed syllables on the beat or like the model
 *                habits         how often the Spanish-speaker habits (age, espeak, missing -s, th…) did NOT show
 *                recovery       street turns answered well first time, and rescued after a clarification
 */
import type { Attempt, Tag } from "./types";
import { CALIBRATION } from "./calibration";

type A = Attempt & { tags?: Tag[] };
const avg = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : 0);

export const PLACEMENT_ID = "placement";
const EARLY = ["pl1", "pl2", "pl3", "pl4"];
const LATE = ["pl5", "pl6"];

/** The latest attempt at each placement prompt decides. */
export function placement(attempts: A[]): { module: 1 | 5 | 9; early: number; late: number; done: boolean } {
  const latest = new Map<string, A>();
  for (const a of attempts) if (a.lessonId === PLACEMENT_ID) latest.set(a.segmentId.replace(/\.2$/, ""), a);
  const score = (ids: string[]) => avg(ids.map((id) => latest.get(id)?.scores.overall ?? 0));
  const early = score(EARLY);
  const late = score(LATE);
  const done = [...EARLY, ...LATE].every((id) => latest.has(id));
  return { module: early >= 75 && late >= 70 ? 9 : early >= 75 ? 5 : 1, early, late, done };
}

const HABITS: Tag[] = ["age", "e-before-s", "final-s", "th", "silent-h", "tense"];

export type Readiness = { comprehension: number | null; rhythmFlow: number | null; habits: number | null; recovery: number | null };

export function readiness(attempts: A[], min = 3): Readiness {
  const listening = (a: A) => a.kind === "decode" || a.kind === "peel" || a.kind === "pair" || a.kind === "tap-ear";
  const decode = attempts.filter(listening).map((a) => a.scores.overall);
  const spoken = attempts.filter((a) => a.engine === "device" && !listening(a) && a.kind !== "tap");
  const rf = spoken.map((a) => (a.scores.rhythm === null ? a.scores.flow : (a.scores.flow + a.scores.rhythm) / 2));
  const habitTries = attempts.filter((a) => a.engine === "device" && (a.tags || []).some((t) => HABITS.includes(t)));
  const slipped = habitTries.filter((a) => a.flags.some((f) => HABITS.includes(f.tag))).length;
  const first = attempts.filter((a) => a.kind === "street");
  const retry = attempts.filter((a) => a.kind === "street-retry");
  const ok = (xs: A[]) => (xs.filter((a) => a.scores.overall >= 70).length / xs.length) * 100;
  return {
    comprehension: decode.length >= min ? avg(decode) : null,
    rhythmFlow: rf.length >= min ? avg(rf) : null,
    habits: habitTries.length >= min ? Math.round(100 - (slipped / habitTries.length) * 100) : null,
    recovery: first.length >= min ? Math.round(retry.length ? (ok(first) + ok(retry)) / 2 : ok(first)) : null,
  };
}

/** A spoken checkpoint is passed at 70% overall across its answers (first go of each street turn counts). */
export function checkpoint(attempts: A[], lessonId: string): { tries: number; score: number; passed: boolean } {
  const mine = attempts.filter((a) => a.lessonId === lessonId && a.kind !== "street-retry");
  const latest = new Map<string, A>();
  for (const a of mine) latest.set(a.segmentId, a);
  const score = avg([...latest.values()].map((a) => a.scores.overall));
  return { tries: latest.size, score, passed: latest.size >= 3 && score >= CALIBRATION.checkPass };
}
