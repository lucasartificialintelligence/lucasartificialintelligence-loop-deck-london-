/**
 * The studio's checks and reports, kept pure so they can be tested: how long a lesson runs, which sound habits each
 * module covers, lines repeated across lessons, what must be recorded before publishing, what changed since the
 * published version, which stored recordings no line uses any more, and which hard lines to fix first.
 */
import type { Lesson, Tag } from "./types";
import { recordable } from "./validate";
import type { Insight } from "./insights";

const WPS = { en: 2.6, es: 2.9 } as const;

/** An estimate of a lesson's running time in seconds, for a learner who answers once or twice per turn. */
export function estimateRuntime(l: Lesson): number {
  // Every line once at a natural pace, plus a breath after each.
  let s = 0;
  for (const line of recordable(l)) s += line.text.split(/\s+/).filter(Boolean).length / (line.lang === "es" ? WPS.es : WPS.en) + 1;
  // Each activity's turn as the player runs it: thinking time, the learner speaking (often twice), the score read out,
  // the model answer and its London form.
  for (const seg of l.segments) {
    if (seg.kind === "prompt") s += (seg.think ?? 4) + 18 + (seg.grow?.length || 0) * 12;
    else if (seg.kind === "street") s += (seg.think ?? 5) + 24;
    else if (seg.kind === "rhythm" || seg.kind === "shadow") s += (3 * 8 * 60) / Math.max(40, seg.bpm) + 10; // 3 passes of ~8 beats
    else if (seg.kind === "decode" || seg.kind === "pair") s += 16;
    else if (seg.kind === "xray") s += 28;
    else if (seg.kind === "peel") s += 45;
    else if (seg.kind === "recall") s += seg.count * 20;
    else if (seg.kind === "subtext") s += 12;
    else if (seg.kind === "sfx") s += 3;
  }
  // Core lessons open with a warm-up and close with a cool-down.
  if (!l.track || l.track === "core") s += 90;
  return Math.round(s);
}

const tagsOf = (l: Lesson): Tag[] => {
  const out: Tag[] = [];
  for (const seg of l.segments) {
    if ("tags" in seg && Array.isArray(seg.tags)) out.push(...seg.tags);
    if (seg.kind === "prompt") for (const m of seg.mistakes || []) if (m.tag) out.push(m.tag);
  }
  return out;
};

/** How often each sound habit is practised, module by module: tag → module → count. */
export function tagCoverage(lessons: Lesson[]): { modules: number[]; rows: { tag: Tag; counts: Record<number, number>; total: number }[] } {
  const by = new Map<Tag, Record<number, number>>();
  const mods = new Set<number>();
  for (const l of lessons) {
    mods.add(l.module);
    for (const t of tagsOf(l)) {
      const c = by.get(t) || {};
      c[l.module] = (c[l.module] || 0) + 1;
      by.set(t, c);
    }
  }
  const rows = [...by.entries()].map(([tag, counts]) => ({ tag, counts, total: Object.values(counts).reduce((a, b) => a + b, 0) }));
  return { modules: [...mods].sort((a, b) => a - b), rows: rows.sort((a, b) => b.total - a.total) };
}

const key = (t: string) => t.toLowerCase().replace(/[^a-z' ]/g, "").replace(/\s+/g, " ").trim();

/** English lines (of four words or more) that appear in more than one lesson: worth varying, or worth a recall instead. */
export function duplicates(lessons: Lesson[], only?: string): { text: string; where: string[] }[] {
  const by = new Map<string, { text: string; where: Set<string> }>();
  for (const l of lessons)
    for (const line of recordable(l)) {
      if (line.lang !== "en" || line.text.split(/\s+/).length < 4) continue;
      const k = key(line.text);
      const e = by.get(k) || { text: line.text, where: new Set<string>() };
      e.where.add(l.id);
      by.set(k, e);
    }
  return [...by.values()].filter((e) => e.where.size > 1 && (!only || e.where.has(only))).map((e) => ({ text: e.text, where: [...e.where].sort() }));
}

/**
 * What has to be recorded before publishing: the x-ray's fast line and every rhythm and shadow chunk. A device voice
 * can't fuse words the London way or land the stresses on the beat, so those lines aren't publishable without a take.
 */
export function publishGate(l: Lesson, recorded: Iterable<string>): string[] {
  const have = new Set(recorded);
  const need: string[] = [];
  for (const s of l.segments) {
    if (s.kind === "xray" && !have.has(`${s.id}.fast`)) need.push(`${s.id}.fast`);
    if ((s.kind === "rhythm" || s.kind === "shadow") && !have.has(s.id)) need.push(s.id);
  }
  return need;
}

/** Segment by segment, what the draft changes compared with another version (usually the published one). */
export function diffLessons(before: Lesson, after: Lesson): { added: string[]; removed: string[]; changed: string[]; meta: string[] } {
  const a = new Map(before.segments.map((s) => [s.id, JSON.stringify(s)]));
  const b = new Map(after.segments.map((s) => [s.id, JSON.stringify(s)]));
  const meta = (["title", "titleEs", "goalEs", "minutes", "track", "episode", "bed"] as const).filter((k) => JSON.stringify(before[k]) !== JSON.stringify(after[k]));
  return {
    added: [...b.keys()].filter((k) => !a.has(k)),
    removed: [...a.keys()].filter((k) => !b.has(k)),
    changed: [...b.keys()].filter((k) => a.has(k) && a.get(k) !== b.get(k)),
    meta: [...meta],
  };
}

/** Recorded segment ids that no line in the lesson uses any more (renamed or deleted lines). */
export function orphanStems(l: Lesson, recorded: Iterable<string>): string[] {
  const used = new Set(recordable(l).map((x) => x.id));
  return [...recorded].filter((id) => !used.has(id));
}

/** Which hard line to fix first: how many people it trips (attempts) times how badly (the gap below 85). */
export function impact(r: Insight): number {
  return r.attempts * Math.max(0, 85 - r.average);
}

/** Lesson × habit: how often each flagged habit shows up in each lesson's shared attempts. */
export function flagMatrix(rows: { lesson_id: string; flags: { tag: string }[] | null }[]): { lessons: string[]; tags: string[]; cell: Record<string, Record<string, number>> } {
  const cell: Record<string, Record<string, number>> = {};
  const tagTotals = new Map<string, number>();
  for (const r of rows)
    for (const f of r.flags || []) {
      (cell[r.lesson_id] ||= {})[f.tag] = (cell[r.lesson_id]![f.tag] || 0) + 1;
      tagTotals.set(f.tag, (tagTotals.get(f.tag) || 0) + 1);
    }
  return { lessons: Object.keys(cell).sort(), tags: [...tagTotals.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([t]) => t), cell };
}

/** "m:ss". */
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
