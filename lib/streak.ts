/**
 * A gentle streak: four sessions a week, not every day, so a missed Tuesday never breaks anything. A session is a day
 * with at least one answer.
 */
import { weekOf } from "./results";

export const WEEK_GOAL = 4;

export function weekSessions(attempts: { at: string }[], now = new Date()): number {
  const wk = weekOf(now);
  return new Set(attempts.filter((a) => weekOf(new Date(a.at)) === wk).map((a) => a.at.slice(0, 10))).size;
}

/** Weeks in a row (counting back from last week, plus this one if already met) with at least four sessions. */
export function weeksInARow(attempts: { at: string }[], now = new Date()): number {
  let n = weekSessions(attempts, now) >= WEEK_GOAL ? 1 : 0;
  for (let k = 1; k < 52; k++) {
    if (weekSessions(attempts, new Date(now.getTime() - k * 7 * 86_400_000)) >= WEEK_GOAL) n++;
    else break;
  }
  return n;
}
