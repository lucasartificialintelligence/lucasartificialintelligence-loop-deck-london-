/**
 * Fill the gaps (18 Dec): the key words of each story line, blanked with a first-letter hint.
 * Pure logic, so it can be tested without React. No grammar words reach the learner.
 */
import { tokens, type Reading } from "@/content/readings";

const STOP: Record<"es" | "en", Set<string>> = {
  es: new Set("para pero como cuando desde donde este esta esto estos estas esos esas aquel muy más mucho mucha muchos muchas porque sobre entre hasta otra otro otros otras todo toda todos todas nada algo también tampoco ahora luego aquí allí entonces mientras siempre nunca solo sólo cada unos unas".split(" ")),
  en: new Set("that this these those with from have there their they them then than what when where which while will would could should about into just very much many some your yours were been being after before also only even ever still because".split(" ")),
};

export type GapPart = { lead: string; word: string; tail: string };

/** Split a token into leading punctuation, the word, and trailing punctuation: «¿Qué → «¿ + Qué. */
export function splitToken(w: string): GapPart {
  const m = /^([^\p{L}\p{N}']*)(.*?)([^\p{L}\p{N}']*)$/u.exec(w);
  return { lead: m?.[1] ?? "", word: m?.[2] ?? w, tail: m?.[3] ?? "" };
}

const bare = (s: string) => s.toLowerCase().replace(/[’`]/g, "'").trim();
const noAccents = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** Which words of a line to blank: the longest content words, never names, 1–3 depending on length and level. */
export function gapIndexes(line: string, lang: "es" | "en", level: Reading["level"] = "beginner"): number[] {
  const tk = tokens(line);
  const want = tk.length < 6 ? 1 : level === "advanced" && tk.length >= 10 ? 3 : 2;
  const cands = tk
    .map((t, j) => ({ j, w: splitToken(t.w).word }))
    .filter(({ j, w }) => w.length >= 4 && !STOP[lang].has(bare(w)) && !(j > 0 && /^\p{Lu}/u.test(w)) && !w.includes("'"));
  return cands
    .sort((a, b) => b.w.length - a.w.length || a.j - b.j)
    .slice(0, want)
    .map((c) => c.j)
    .sort((a, b) => a - b);
}

export type GapMark = "ok" | "accent" | "wrong";

/** Right, right but for an accent (counts, with a nudge), or not yet. Capitals don't matter. */
export function checkGap(typed: string, answer: string): GapMark {
  const a = bare(answer);
  const t = bare(typed).replace(/[.,;:!?¡¿«»"]/g, "");
  if (!t) return "wrong";
  if (t === a) return "ok";
  if (noAccents(t) === noAccents(a)) return "accent";
  return "wrong";
}

/** The hint shown in an empty gap: the first letter and one dot per missing letter. */
export function gapHint(word: string): string {
  return word.slice(0, 1) + "·".repeat(Math.max(0, [...word].length - 1));
}
