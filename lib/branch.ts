/**
 * Branching scenes (19 Dec): the reaction to the answer you gave, and the next line it leads to, if any. The answer is
 * the one the judge matched (lib/roleplay judge().best); a tone choice keeps its own reply.
 */
import type { RoleTurn } from "@/content/roleplays-types";

export type Reaction = { r: string; then?: string };

export function reactionFor(turn: Pick<RoleTurn, "answers" | "reacts">, bestAnswer: string): Reaction | null {
  const i = turn.answers.indexOf(bestAnswer);
  const b = i >= 0 ? turn.reacts?.[i] : undefined;
  if (b === undefined) return null;
  const x = typeof b === "string" ? { r: b } : b;
  return x.r || x.then ? x : null;
}
