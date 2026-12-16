/**
 * Spaced recall without flashcards: a phrase the learner found hard (scored under 75, or replayed) comes back inside a
 * later lesson's audio, 1, 3 and 7 days after. Kept on the device (localStorage); nothing about the learner leaves it.
 */
import type { PromptSegment } from "./types";

export type Due = { lessonId: string; prompt: PromptSegment; step: 0 | 1 | 2; due: string };
const KEY = "loopdeck.recall.v1";
const DAYS = [1, 3, 7];

const read = (): Due[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]") as Due[];
  } catch {
    return [];
  }
};
const write = (q: Due[]) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(q.slice(-200)));
  } catch {
    /* private mode: recall just doesn't persist */
  }
};

export const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86_400_000);

/** Queue a prompt after a weak attempt (or move it back to the start if it was already queued). */
export function remember(lessonId: string, prompt: PromptSegment, now = new Date(), q = read()): Due[] {
  const rest = q.filter((x) => x.prompt.id !== prompt.id);
  const next = [...rest, { lessonId, prompt, step: 0 as const, due: addDays(now, DAYS[0]!).toISOString() }];
  if (typeof localStorage !== "undefined") write(next);
  return next;
}

/** A strong attempt on a due phrase moves it to its next gap; after the third it leaves the queue. */
export function passed(promptId: string, now = new Date(), q = read()): Due[] {
  const next = q.flatMap((x) => {
    if (x.prompt.id !== promptId) return [x];
    if (x.step >= 2) return [];
    const step = (x.step + 1) as 1 | 2;
    return [{ ...x, step, due: addDays(now, DAYS[step]!).toISOString() }];
  });
  if (typeof localStorage !== "undefined") write(next);
  return next;
}

/** The phrases due now, oldest first, at most n. */
export function dueNow(n: number, now = new Date(), q = read()): Due[] {
  return q.filter((x) => new Date(x.due) <= now).sort((a, b) => a.due.localeCompare(b.due)).slice(0, n);
}
