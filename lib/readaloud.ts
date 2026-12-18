/**
 * Read it aloud (18 Dec, the owner: "would it give you a pronunciation test or a report?"): the learner reads each line
 * of a story out loud; the phone's speech recognition says which words it caught. Each word of the line is marked
 * clear, nearly or missed, and the story ends with a report. The phone's estimate, never a certificate; nothing kept.
 */
import { align } from "./score";
import { tokens } from "@/content/readings";

export type WordMark = "ok" | "near" | "missed";
export type LineResult = { marks: WordMark[]; score: number; heard: string };

const tok = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9ñ' ]+/g, " ")
    .split(/\s+/)
    .filter(Boolean);

/** Marks for every word of the line as written (one per word, punctuation and all), from the best of the readings. */
export function gradeLine(line: string, readings: string[]): LineResult {
  const words = tokens(line).map((t) => tok(t.w).join(""));
  const idx = words.map((w, i) => (w ? i : -1)).filter((i) => i >= 0);
  let best: LineResult = { marks: words.map(() => "missed"), score: 0, heard: readings[0] ?? "" };
  for (const r of readings.length ? readings : [""]) {
    const a = align(idx.map((i) => words[i]).join(" "), r, tok);
    const marks: WordMark[] = words.map(() => "ok");
    a.forEach((x, k) => (marks[idx[k]!] = x.status));
    const score = idx.length ? Math.round((100 * a.reduce((s, x) => s + (x.status === "ok" ? 1 : x.status === "near" ? 0.5 : 0), 0)) / idx.length) : 0;
    if (score > best.score || (score === best.score && !best.heard)) best = { marks, score, heard: r };
  }
  return best;
}

/** The words to practise: missed first, then nearly, each once, as written in the story (no punctuation). */
export function wordsToPractise(lines: string[], results: (LineResult | undefined)[], max = 5): string[] {
  const out: string[] = [];
  for (const want of ["missed", "near"] as const)
    lines.forEach((l, i) =>
      tokens(l).forEach((t, j) => {
        const w = t.w.replace(/^[«¿¡"“(]+|[»?!.,;:"”)]+$/g, "");
        if (results[i]?.marks[j] === want && w && !out.includes(w)) out.push(w);
      }),
    );
  return out.slice(0, max);
}
