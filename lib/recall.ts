/**
 * Smart spacing without flashcards, inside the audio. Every phrase the learner answers gets its own stability (how many
 * days it holds) and difficulty (1 easy to 10 hard), updated from each answer, in the spirit of FSRS:
 *
 *   again (under 60)   comes back in this same session, a few minutes later, and again tomorrow morning
 *   hard (60–74)       comes back in this session too, then in about a day
 *   good (75–89)       its gap grows (from 3 days)
 *   easy (90+)         its gap grows fast (from 7 days)
 *
 * A phrase graduates (leaves the queue) only when it holds for two months AND has been said at 80%+ on two different
 * days: one lucky answer never retires it.
 *
 * Kept on the device (localStorage); nothing about the learner leaves it. Recall segments ask whatever is due.
 */
import type { PromptSegment } from "./types";

export type Due = { lessonId: string; prompt: PromptSegment; step?: 0 | 1 | 2; due: string; s?: number; d?: number; reps?: number; lapses?: number; strongDays?: string[] };
export type Grade = "again" | "hard" | "good" | "easy";
const KEY = "loopdeck.recall.v1";
const DAY = 86_400_000;
const MASTERED_DAYS = 60;

const read = (): Due[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]") as Due[];
  } catch {
    return [];
  }
};
const write = (q: Due[]) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(q.slice(-400)));
  } catch {
    /* private mode: recall just doesn't persist */
  }
};

export const addDays = (d: Date, n: number) => new Date(d.getTime() + n * DAY);
export const gradeOf = (score: number): Grade => (score < 60 ? "again" : score < 75 ? "hard" : score < 90 ? "good" : "easy");

const S0: Record<Grade, number> = { again: 0.4, hard: 1, good: 3, easy: 7 };
const D0: Record<Grade, number> = { again: 7, hard: 6, good: 5, easy: 3 };
const DD: Record<Grade, number> = { again: 1.5, hard: 0.5, good: -0.3, easy: -1 };
const GROW: Record<Grade, number> = { again: 0, hard: 0.3, good: 1.2, easy: 2.2 };

/** The next stability and difficulty after an answer. Legacy entries (1/3/7-day steps) start from their step. */
export function nextMemory(prev: { s?: number; d?: number; step?: number } | null, g: Grade): { s: number; d: number } {
  if (!prev) return { s: S0[g], d: D0[g] };
  const s0 = prev.s ?? [1, 3, 7][prev.step ?? 0]!;
  const d0 = prev.d ?? 5;
  const d = Math.max(1, Math.min(10, d0 + DD[g]));
  const s = g === "again" ? Math.max(0.4, s0 * 0.3) : Math.max(s0 + (g === "hard" ? 0.5 : 1), s0 * (1 + (GROW[g] * (11 - d)) / 10));
  return { s: Math.round(s * 100) / 100, d: Math.round(d * 10) / 10 };
}

/**
 * Record an answer to a phrase. Returns the new queue and whether it should come back later in this same session.
 */
export function review(lessonId: string, prompt: PromptSegment, score: number, now = new Date(), q = read()): { queue: Due[]; soon: boolean } {
  const g = gradeOf(score);
  const prev = q.find((x) => x.prompt.id === prompt.id) ?? null;
  const m = nextMemory(prev, g);
  const rest = q.filter((x) => x.prompt.id !== prompt.id);
  const day = now.toISOString().slice(0, 10);
  const strongDays = score >= 80 ? Array.from(new Set([...(prev?.strongDays ?? []), day])).slice(-5) : (prev?.strongDays ?? []);
  const keep = m.s < MASTERED_DAYS || strongDays.length < 2;
  const item: Due = { lessonId: prev?.lessonId ?? lessonId, prompt: prev?.prompt ?? prompt, due: addDays(now, Math.min(m.s, MASTERED_DAYS)).toISOString(), s: m.s, d: m.d, reps: (prev?.reps ?? 0) + 1, lapses: (prev?.lapses ?? 0) + (g === "again" ? 1 : 0), strongDays };
  const queue = keep ? [...rest, item] : rest;
  if (typeof localStorage !== "undefined") write(queue);
  return { queue, soon: g === "again" || g === "hard" };
}

/** A weak answer (kept for older callers): the same as reviewing it at 40%. */
export function remember(lessonId: string, prompt: PromptSegment, now = new Date(), q = read()): Due[] {
  return review(lessonId, prompt, 40, now, q).queue;
}

/** A strong answer to a queued phrase (kept for older callers): reviewed at 85%, only if it is queued. */
export function passed(promptId: string, now = new Date(), q = read()): Due[] {
  const it = q.find((x) => x.prompt.id === promptId);
  return it ? review(it.lessonId, it.prompt, 85, now, q).queue : q;
}

/** The phrases due now, most overdue first (and, among those, the hardest), at most n. */
export function dueNow(n: number, now = new Date(), q = read()): Due[] {
  return q
    .filter((x) => new Date(x.due) <= now)
    .sort((a, b) => a.due.localeCompare(b.due) || (b.d ?? 5) - (a.d ?? 5))
    .slice(0, n);
}
