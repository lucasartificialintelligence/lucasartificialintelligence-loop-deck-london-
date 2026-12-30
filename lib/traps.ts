/**
 * Your traps: the sentences you keep missing, from the answers kept on this phone (the owner, 17 Dec: "your-traps
 * warm-up… progress measured in mistakes fixed, not days opened"). A sentence is a trap when its latest score is under
 * 80, or it was missed twice in its last three tries; it drops out once you say it from memory in a warm-up, and comes
 * back if you miss it again after that.
 */
import type { PromptSegment, Tag } from "./types";
import type { EsPrompt } from "./spanish";
import { ALL_LESSONS } from "./lessons-list";
import { ES_ALL } from "@/content/spanish";

export type Trap = { key: string; course: "en" | "es"; lessonId: string; cue: string; answer: string; answers: string[]; latest: number; misses: number; tags: string[]; en?: PromptSegment; es?: EsPrompt };

const FIXED = "loopdeck.trapsFixed";
const read = <X,>(k: string, d: X): X => {
  try {
    return typeof localStorage === "undefined" ? d : ((JSON.parse(localStorage.getItem(k) || "null") as X) ?? d);
  } catch {
    return d;
  }
};

/** Every sentence of every lesson, by "lessonId:promptId", for both courses. */
let enIdx: Map<string, { lessonId: string; p: PromptSegment }> | null = null;
let esIdx: Map<string, { lessonId: string; p: EsPrompt }> | null = null;
export function enIndex() {
  if (!enIdx) {
    enIdx = new Map();
    for (const l of ALL_LESSONS) for (const s of l.segments) if (s.kind === "prompt") enIdx.set(`${l.id}:${s.id}`, { lessonId: l.id, p: s });
  }
  return enIdx;
}
export function esIndex() {
  if (!esIdx) {
    esIdx = new Map();
    for (const l of ES_ALL) for (const s of l.segments) if (s.kind === "prompt") esIdx.set(`${l.id}:${s.id}`, { lessonId: l.id, p: s as EsPrompt });
  }
  return esIdx;
}

export type Try = { key: string; score: number; at: string; tags: string[] };

export function tries(course: "en" | "es"): Try[] {
  if (course === "en") {
    const a = read<{ lessonId: string; segmentId: string; scores: { overall: number }; at: string; tags?: Tag[]; flags?: { tag: string }[] }[]>("loopdeck.attempts", []);
    return a.map((x) => ({ key: `${x.lessonId}:${x.segmentId}`, score: x.scores.overall, at: x.at, tags: [...(x.tags ?? []), ...(x.flags ?? []).map((f) => f.tag)] }));
  }
  const a = read<{ lessonId: string; promptId: string; score: number; at: string; traps?: string[] }[]>("loopdeck.es.attempts", []);
  return a.map((x) => ({ key: `${x.lessonId}:${x.promptId}`, score: x.score, at: x.at, tags: x.traps ?? [] }));
}

/** Your traps for a course, the most stubborn first. */
export function trapsFor(course: "en" | "es", max = 6): Trap[] {
  const fixed = read<Record<string, string>>(FIXED, {});
  const by = new Map<string, Try[]>();
  for (const t of tries(course)) by.set(t.key, [...(by.get(t.key) ?? []), t]);
  const out: Trap[] = [];
  for (const [key, ts] of by) {
    const last3 = ts.slice(-3);
    const latest = ts[ts.length - 1]!;
    const misses = last3.filter((x) => x.score < 70).length;
    if (!(latest.score < 80 || misses >= 2)) continue;
    if (fixed[key] && fixed[key]! > latest.at) continue;
    if (course === "en") {
      const hit = enIndex().get(key);
      if (!hit) continue;
      out.push({ key, course, lessonId: hit.lessonId, cue: hit.p.es, answer: hit.p.answers[0]!.text, answers: hit.p.answers.map((a) => a.text), latest: latest.score, misses, tags: [...new Set(ts.flatMap((x) => x.tags))], en: hit.p });
    } else {
      const hit = esIndex().get(key);
      if (!hit) continue;
      out.push({ key, course, lessonId: hit.lessonId, cue: hit.p.cue, answer: hit.p.answers[0]!, answers: hit.p.answers, latest: latest.score, misses, tags: [...new Set(ts.flatMap((x) => x.tags))], es: hit.p });
    }
  }
  return out.sort((a, b) => b.misses - a.misses || a.latest - b.latest).slice(0, max);
}

/** Said from memory in a warm-up: off the list until the next miss. */
export function markFixed(key: string, now = new Date()): void {
  try {
    const f = read<Record<string, string>>(FIXED, {});
    f[key] = now.toISOString();
    localStorage.setItem(FIXED, JSON.stringify(f));
  } catch {
    /* private mode */
  }
}

/** The traps most often behind your misses (tag counts), for the warm-up's header. */
export function topTags(traps: Trap[], n = 3): string[] {
  const c = new Map<string, number>();
  for (const t of traps) for (const g of t.tags) c.set(g, (c.get(g) ?? 0) + 1);
  return [...c.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([g]) => g);
}
