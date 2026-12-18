/**
 * The drill rules shared by every player (the owner, 17 Dec: "learners should be speaking 80% of the time"):
 *
 * - Silent by default. The target is said once, then the mic opens. A clean answer gets a soft ding and a green flash,
 *   no words, and the next rep starts. A near or missed answer gets ONE short cue on screen (12 words at most), the
 *   target again, and an immediate retry. Tips, "why" and examples are behind a tap.
 * - Two clean hits lock an item in, and at least one of them must be from memory (no audio first). One lucky try, or
 *   parroting the audio two seconds after hearing it, is not enough.
 * - A miss from memory slips the item back a couple of cards later, so it comes round again naturally.
 *
 * The thresholds are honest about what the phone can judge: it scores words it recognised, not vowel quality, and
 * Safari often reports no confidence at all. So "clean" is 85+ for phrases (the old "Spot on"), and for a single letter
 * or sound it is "the phone heard the right thing" (letterScore gives a match 70–95; a near miss tops out at 45).
 */

export type Tier = "clean" | "near" | "miss";

/**
 * Voice commands in a drill (18 Dec, both tracks): a short "again", "slower" or "skip", in either language. Only when the
 * answer itself didn't land, so a real answer that happens to be "otra vez" is never taken as a command.
 */
export function voiceCommand(heard: string): "again" | "slower" | "skip" | null {
  const t = heard.trim().toLowerCase();
  if (!t || t.split(/\s+/).length > 3) return null;
  if (/^(skip|next|salta|s[aá]ltala|siguiente|paso)\b/.test(t)) return "skip";
  if (/^(slower|slowly|slow down|more slowly|m[aá]s despacio|despacio|m[aá]s lento)\b/.test(t)) return "slower";
  if (/^(again|repeat|one more time|sorry|pardon|otra vez|repite|rep[ií]telo|de nuevo)\b/.test(t)) return "again";
  return null;
}
export type Rep = "guided" | "recall";
export type Bands = { clean: number; near: number };

export const PHRASE: Bands = { clean: 85, near: 65 };
export const LETTER: Bands = { clean: 70, near: 40 };

export function tierOf(score: number, b: Bands = PHRASE): Tier {
  return score >= b.clean ? "clean" : score >= b.near ? "near" : "miss";
}

/** One short cue: the first sentence, cut to `max` words. Never a paragraph on screen after a miss. */
export function cue(text: string, max = 12): string {
  const first = (text.trim().match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text.trim()).trim();
  const w = first.split(/\s+/).filter(Boolean);
  return w.length <= max ? first : `${w.slice(0, max).join(" ").replace(/[,;:]$/, "")}…`;
}

/** How an item stands: clean hits so far, and whether one of them came from memory. */
export type Mastery = { hits: number; recall: boolean };
export const fresh = (): Mastery => ({ hits: 0, recall: false });
export const locked = (m: Mastery): boolean => m.hits >= 2 && m.recall;

/** Count one try. Only clean tries count; a clean try from memory marks the recall. */
export function count(m: Mastery, tier: Tier, rep: Rep): Mastery {
  if (tier !== "clean") return m;
  return { hits: m.hits + 1, recall: m.recall || rep === "recall" };
}

/** The next rep for an item: heard first until it has one clean hit, then from memory. */
export const repFor = (m: Mastery): Rep => (m.hits >= 1 ? "recall" : "guided");

export type Card<T> = { item: T; m: Mastery; tries: number; misses: number };
export type Step = "recall" | "retry" | "later" | "locked" | "moveon";

export const deal = <T>(items: T[]): Card<T>[] => items.map((item) => ({ item, m: fresh(), tries: 0, misses: 0 }));

/**
 * After a try on the front card: what happens next, and the new queue.
 * - clean, guided → straight to the recall rep (same card).
 * - clean, recall → locked in once there are 2 clean hits; leaves the queue.
 * - a first miss on a heard rep → one retry, now.
 * - any other miss → back in the queue `gap` cards later (or next, if it is the last).
 * - after `maxTries` tries → move on (the trouble list keeps it for another day). Never an endless loop.
 */
export function afterTry<T>(queue: Card<T>[], tier: Tier, o: { gap?: number; maxTries?: number } = {}): { queue: Card<T>[]; step: Step; card: Card<T> } {
  const [front, ...rest] = queue;
  if (!front) throw new Error("empty queue");
  const rep = repFor(front.m);
  const card: Card<T> = { ...front, tries: front.tries + 1, m: count(front.m, tier, rep) };
  if (tier === "clean") {
    if (locked(card.m)) return { queue: rest, step: "locked", card };
    return { queue: [{ ...card, misses: 0 }, ...rest], step: "recall", card };
  }
  if (card.tries >= (o.maxTries ?? 6)) return { queue: rest, step: "moveon", card };
  if (rep === "guided" && front.misses === 0) return { queue: [{ ...card, misses: 1 }, ...rest], step: "retry", card };
  const at = Math.min(o.gap ?? 2, rest.length);
  return { queue: [...rest.slice(0, at), { ...card, misses: 0 }, ...rest.slice(at)], step: "later", card };
}

/** The end-of-session wrap: up to `n` items not yet locked in, misses first, then the weakest. */
export function wrapPick<T>(items: { item: T; m: Mastery; best: number }[], n: number): T[] {
  return items
    .filter((x) => !locked(x.m))
    .sort((a, b) => a.m.hits - b.m.hits || a.best - b.best)
    .slice(0, n)
    .map((x) => x.item);
}
