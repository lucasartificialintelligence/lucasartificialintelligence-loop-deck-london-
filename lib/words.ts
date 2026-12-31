/**
 * Top words (31 Dec, #5): the words used most across Loop Deck's own spoken lines (lessons, scenes, printables), each
 * with the shortest real line it appears in, so it's learned as something to say, never as a list item. Counted from
 * the course, not from a general corpus: the numbers say how often a learner meets the word here.
 */
import { courseLessons, lessonLines } from "@/lib/course-lines";
import { SCENES } from "@/content/real-life";
import { PRINTABLES, phrasesOf } from "@/content/printables";

type C = "en" | "es";
export type Word = { w: string; n: number; line: string };
const cache: Partial<Record<C, Word[]>> = {};

export function courseText(course: C): string[] {
  return [...courseLessons(course).flatMap((l) => lessonLines(course, l.id)), ...SCENES[course].flatMap((s) => s.steps.flatMap((x) => [x.you, x.them ?? ""])), ...PRINTABLES[course].flatMap(phrasesOf)].filter(Boolean);
}

export function topWords(course: C, max = 2000, lines = courseText(course)): Word[] {
  if (!arguments[2] && cache[course]) return cache[course]!.slice(0, max);
  const n = new Map<string, number>();
  const best = new Map<string, string>();
  // Lines that explain a word in the other language («Significa…») would count the other language's words.
  for (const line of lines.filter((l) => !/[«»]/.test(l))) {
    const seen = new Set<string>();
    for (const raw of line.toLowerCase().match(/[\p{L}']+/gu) ?? []) {
      const w = raw.replace(/^'+|'+$/g, "");
      if (w.length < 2 && !/^[ayoe]$/.test(w)) continue;
      if (seen.has(w)) continue;
      seen.add(w);
      n.set(w, (n.get(w) ?? 0) + 1);
      const b = best.get(w);
      const clean = line.trim();
      if (clean.split(/\s+/).length >= 2 && (!b || clean.length < b.length)) best.set(w, clean);
    }
  }
  const out = [...n]
    .filter(([w]) => best.has(w))
    .map(([w, k]) => ({ w, n: k, line: best.get(w)! }))
    .sort((a, b) => b.n - a.n || a.w.localeCompare(b.w));
  if (!arguments[2]) cache[course] = out;
  return out.slice(0, max);
}
