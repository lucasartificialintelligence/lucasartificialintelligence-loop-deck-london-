/**
 * Civics practice (19 Dec): pick a practice test, mark it, and find the topics to go over. All on the device; the
 * best score is kept locally and nothing is sent.
 */
import type { Q } from "@/content/citizenship";

/** A shuffled pick of n questions (seeded, so a test can be repeated or checked). */
export function pickTest(bank: Q[], n: number, seed: number): number[] {
  const idx = bank.map((_, i) => i);
  let s = seed >>> 0 || 1;
  for (let i = idx.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    [idx[i], idx[j]] = [idx[j]!, idx[i]!];
  }
  return idx.slice(0, Math.min(n, idx.length));
}

export type Marked = { right: number; of: number; passed: boolean; review: string[] };

/** Mark the answers (question index → option chosen). `review`: topics with a wrong or blank answer, most first. */
export function mark(bank: Q[], picked: number[], answers: Record<number, number>, pass: number): Marked {
  let right = 0;
  const miss = new Map<string, number>();
  for (const i of picked) {
    const q = bank[i]!;
    if (answers[i] === q.a) right++;
    else miss.set(q.topic, (miss.get(q.topic) ?? 0) + 1);
  }
  const review = [...miss.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t);
  return { right, of: picked.length, passed: right >= pass, review };
}

const KEY = (c: string) => `loopdeck.civics.${c}`;
export type Best = { right: number; of: number; at: string };
export function loadBest(c: "en" | "es"): Best | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY(c)) ?? "null") as Best | null;
    return v && typeof v.right === "number" && typeof v.of === "number" ? v : null;
  } catch {
    return null;
  }
}
export function saveBest(c: "en" | "es", m: { right: number; of: number }): Best | null {
  const old = loadBest(c);
  if (old && old.right / old.of >= m.right / m.of) return old;
  const b = { right: m.right, of: m.of, at: new Date().toISOString() };
  try {
    localStorage.setItem(KEY(c), JSON.stringify(b));
  } catch {
    /* private mode */
  }
  return b;
}
