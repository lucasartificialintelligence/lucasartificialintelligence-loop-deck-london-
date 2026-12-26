/**
 * The 60-second, no-prep drill (17 Dec): rapid-fire sentences from the B1–B2 hacks. One cue at a time, say it, next.
 * Pure helpers here; the page does the timing and the listening.
 */
import { EN_TIPS } from "@/content/english-tips";
import { ES_TIPS } from "@/content/spanish-tips";

export type QuickItem = { cue: string; answers: string[]; from: string };
export const QUICK_HACKS = { es: ["esh34", "esh35", "esh36", "esh37", "esh26", "esh19", "esh38", "esh39", "esh40", "esh41", "esh42", "esh43", "esh44", "esh45"], en: ["enh40", "enh41", "enh42", "enh43", "enh30", "enh20", "enh44", "enh45", "enh46", "enh47", "enh48", "enh49", "enh50", "enh51"] } as const;

/** `all` (26 Dec, late: cold start) mixes every hack in the course, not just the B1–B2 ones. */
export function quickPool(course: "en" | "es", all = false): QuickItem[] {
  const out: QuickItem[] = [];
  if (course === "es") {
    for (const id of all ? ES_TIPS.map((x) => x.id) : QUICK_HACKS.es) {
      const l = ES_TIPS.find((x) => x.id === id);
      for (const s of l?.segments ?? []) if (s.kind === "prompt") out.push({ cue: s.cue, answers: s.answers, from: l!.title });
    }
  } else {
    for (const id of all ? EN_TIPS.map((x) => x.id) : QUICK_HACKS.en) {
      const l = EN_TIPS.find((x) => x.id === id);
      for (const s of l?.segments ?? []) if (s.kind === "prompt") out.push({ cue: s.es, answers: s.answers.map((a) => a.text), from: l!.titleEs });
    }
  }
  // Short ones only: rapid fire, not essays.
  return out.filter((x) => x.answers[0]!.split(/\s+/).length <= 9);
}

/** A shuffled round (seeded for tests). */
export function quickRound(course: "en" | "es", n = 20, seed = Date.now(), all = false): QuickItem[] {
  const xs = [...quickPool(course, all)];
  let r = seed % 2147483647 || 1;
  for (let i = xs.length - 1; i > 0; i--) {
    r = (r * 16807) % 2147483647;
    const j = r % (i + 1);
    [xs[i], xs[j]] = [xs[j]!, xs[i]!];
  }
  return xs.slice(0, n);
}
