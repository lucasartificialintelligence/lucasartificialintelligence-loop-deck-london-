/**
 * Marking, in one place (19 Dec, spec: "all marking logic isolated in a single module, shared by the web app and any
 * future mobile build"). Deterministic: no AI, nothing sent anywhere.
 *  - Dictation: word by word against the line, accents counted as slips, a plain tip per slip (lib/dictation).
 *  - Calls: lines right from memory / with help / missed (the call engine, judged by lib/roleplay).
 *  - The pupil's code and the teacher's table: what was done, out of what, accent slips, and a draft mark (lib/class-work).
 */
import { draftMark, parseResult, readPasted, resultCode, type Item, type Parsed } from "./class-work";
export { markDictation, tipFor } from "./dictation";
export { draftMark, parseResult, readPasted, resultCode, whyBad, missingNumbers, ranges } from "./class-work";
export type { Item, Parsed, Why } from "./class-work";

/**
 * A pupil who sent more than one code: keep their best (highest draft mark); on a tie, the one pasted last.
 * Returns the codes kept, by work and class number, and which numbers sent more than one.
 */
export function bestByPupil(good: Parsed[]): { byWork: Map<string, Map<number, Parsed>>; repeats: Map<string, number[]> } {
  const byWork = new Map<string, Map<number, Parsed>>();
  const repeats = new Map<string, number[]>();
  for (const p of good) {
    if (!byWork.has(p.id)) byWork.set(p.id, new Map());
    const m = byWork.get(p.id)!;
    const prev = m.get(p.num);
    if (prev) repeats.set(p.id, [...new Set([...(repeats.get(p.id) ?? []), p.num])]);
    if (!prev || (draftMark(p.items) ?? -1) >= (draftMark(prev.items) ?? -1)) m.set(p.num, p);
  }
  return { byWork, repeats };
}

// Re-exported so callers need only this module.
export const marking = { draftMark, parseResult, readPasted, resultCode };
export type MarkItem = Item;
