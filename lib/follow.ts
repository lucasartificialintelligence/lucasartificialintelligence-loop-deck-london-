/**
 * Follow me as I read (18 Dec): the phone listens the whole time and moves line by line at the reader's pace.
 * Pure logic, so it can be tested without a microphone.
 */
import { gradeLine, type WordMark } from "./readaloud";

export const words = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9ñ' ]+/g, " ")
    .split(/\s+/)
    .filter(Boolean);

export type Progress = { marks: WordMark[]; score: number; coverage: number; lastHit: boolean };

/** How much of the line has been said so far. */
export function progress(line: string, spoken: string[]): Progress {
  const g = gradeLine(line, spoken.length ? [spoken.join(" ")] : []);
  const n = g.marks.length || 1;
  const hit = g.marks.filter((m) => m !== "missed").length;
  return { marks: g.marks, score: g.score, coverage: hit / n, lastHit: g.marks.length > 0 && g.marks[g.marks.length - 1] !== "missed" };
}

/** The line is done when its end was said, nearly all of it was said, or the reader paused after saying a fair part of it. */
export function lineFinished(p: Progress, quietMs: number): boolean {
  return (p.lastHit && p.coverage >= 0.6) || p.coverage >= 0.9 || (quietMs >= 1800 && p.coverage >= 0.4);
}

/** Words read past the end of this line belong to the next one. */
export function spill(line: string, spoken: string[]): string[] {
  const lw = words(line);
  const last = lw[lw.length - 1];
  if (!last) return [];
  const at = spoken.lastIndexOf(last);
  return at >= 0 ? spoken.slice(at + 1) : [];
}
