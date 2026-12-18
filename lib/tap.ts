/**
 * Tap mode: optional, screen-on activities for when speaking out loud isn't possible (a quiet bus, a library). Built
 * from the course's own lines, graded on the phone, and saved into progress like any answer:
 *
 *   ear    a fast London line is played; tap what it means (three choices)
 *   order  tap the chunks of a London sentence in order: [Can I get] [a tea with milk] [to take away?]
 *   habit  two versions of a sentence; tap the one with the Spanish-speaker habit in it
 *
 * Speaking stays the core: tap mode is a booster, and it says so.
 */
import type { Lesson, Tag } from "./types";

export type TapItem =
  | { kind: "ear"; id: string; play: string; options: string[]; answer: number; tags: Tag[]; explain: string }
  | { kind: "order"; id: string; es: string; chunks: string[]; tags: Tag[]; explain: string }
  | { kind: "habit"; id: string; es: string; options: string[]; answer: number; tags: Tag[]; explain: string };

/** A small seeded shuffle, so a session is stable while it runs and different next time. */
export function shuffle<T>(xs: T[], seed: number): T[] {
  const a = [...xs];
  let s = seed || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) % 2147483648;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

/** Split a sentence into 3 or 4 chunks of whole words, the bigger chunks first. */
export function chunk(sentence: string): string[] {
  const w = sentence.replace(/[.?!]$/, "").split(/\s+/);
  const n = w.length >= 8 ? 4 : 3;
  const size = Math.ceil(w.length / n);
  const out: string[] = [];
  for (let i = 0; i < w.length; i += size) out.push(w.slice(i, i + size).join(" "));
  return out;
}

export function tapItems(lessons: Lesson[], seed: number, n = 10): TapItem[] {
  const ear: TapItem[] = [];
  const order: TapItem[] = [];
  const habit: TapItem[] = [];
  const decodes = lessons.flatMap((l) => l.segments.filter((s) => s.kind === "decode").map((s) => ({ l, s })));
  for (const [k, { l, s }] of decodes.entries()) {
    if (s.kind !== "decode") continue;
    const others = shuffle(decodes.filter((_, j) => j !== k), seed + k).slice(0, 2).map((o) => (o.s.kind === "decode" ? o.s.es : ""));
    const options = shuffle([s.es, ...others], seed * 7 + k);
    ear.push({ kind: "ear", id: `${l.id}.${s.id}`, play: s.answers[0]!.text, options, answer: options.indexOf(s.es), tags: s.tags, explain: `Era «${s.answers[0]!.text}»: ${s.es}` });
  }
  for (const l of lessons) {
    for (const s of l.segments) {
      if (s.kind !== "prompt") continue;
      const a = s.answers.find((x) => x.street) || s.answers[0]!;
      const words = a.text.split(/\s+/).length;
      if (words >= 4 && words <= 10 && (!l.track || l.track === "core")) order.push({ kind: "order", id: `${l.id}.${s.id}`, es: s.es, chunks: chunk(a.text), tags: s.tags, explain: a.text });
      if (s.mistake && s.mistake.said.split(/\s+/).length >= 2) {
        const options = shuffle([s.mistake.said, s.answers[0]!.text], seed + s.id.length);
        habit.push({ kind: "habit", id: `${l.id}.${s.id}`, es: s.es, options, answer: options.indexOf(s.mistake.said), tags: s.tags, explain: s.mistake.fix });
      }
    }
  }
  // Mixed: ear, order, habit, ear, order, habit…
  const e = shuffle(ear, seed), o = shuffle(order, seed + 1), h = shuffle(habit, seed + 2);
  const out: TapItem[] = [];
  for (let i = 0; out.length < n && (i < e.length || i < o.length || i < h.length); i++) for (const list of [e, o, h]) if (list[i] && out.length < n) out.push(list[i]!);
  return out;
}

/** Score an answer: a choice is right or wrong; an order scores the chunks in the right place. */
export function gradeTap(item: TapItem, answer: number | string[]): { score: number; right: boolean } {
  if (item.kind === "order") {
    const got = answer as string[];
    const inPlace = item.chunks.filter((c, i) => got[i] === c).length;
    const score = Math.round((inPlace / item.chunks.length) * 100);
    return { score, right: score === 100 };
  }
  const right = answer === item.answer;
  return { score: right ? 100 : 0, right };
}
