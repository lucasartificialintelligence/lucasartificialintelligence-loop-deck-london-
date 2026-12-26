/**
 * The word-tile builder's logic (components/WordBuilder.tsx): the sentence's words as tiles, shuffled, plus a couple
 * of words from the lesson's other sentences as traps; and the check. Punctuation never becomes a tile.
 */
import { EN_REGIONAL, ES_REGIONAL } from "@/content/regional";

export type Tile = { id: number; w: string };

/** The words of a sentence as they'd go on tiles: no punctuation, case kept (I, London, Natalia). */
export const tileWords = (s: string): string[] =>
  s
    .replace(/[¿?¡!.,;:«»"“”]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
const norm = (w: string) => w.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "'");

export function shuffle<X>(xs: X[], rnd = Math.random): X[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

/** Tiles for one sentence: its words plus up to `traps` words from the others that aren't already in it. */
export function makeTiles(answer: string, others: string[], traps = 2, rnd = Math.random): Tile[] {
  const words = tileWords(answer);
  const have = new Set(words.map(norm));
  const pool = [...new Set(others.flatMap(tileWords).filter((w) => !have.has(norm(w)) && w.length > 1))];
  const extra = shuffle(pool, rnd).slice(0, traps);
  let tiles = shuffle([...words, ...extra], rnd);
  // Never hand it over already in order.
  if (tiles.slice(0, words.length).map(norm).join(" ") === words.map(norm).join(" ") && words.length > 1) tiles = [...tiles.slice(1), tiles[0]!];
  return tiles.map((w, id) => ({ id, w }));
}

/** Right when the built words match the sentence's, ignoring case and accents typed or not. */
export const isRight = (built: string[], answer: string): boolean => built.map(norm).join(" ") === tileWords(answer).map(norm).join(" ");

/** How much of the sentence a spoken attempt contains, 0–1 (for the say-it check after building). */
function matchOnce(heard: string, answer: string): number {
  const want = tileWords(answer).map(norm);
  const gotList = tileWords(heard).map(norm);
  const got = new Set(gotList);
  if (!want.length) return 0;
  // 18 Dec (mic complaints): phones drop tiny words ("a", "de", "el", "se") and mishear one letter of longer ones.
  // A tiny word counts half as much; a word of 4+ letters one letter off (llamó / llamo, cancel / cancelled aside) still counts.
  let total = 0;
  let hit = 0;
  for (const w of want) {
    const weight = w.length <= 2 ? 0.5 : 1;
    total += weight;
    if (got.has(w)) hit += weight;
    else if (w.length >= 4 && gotList.some((g) => g.length >= 3 && oneOff(g, w))) hit += weight * 0.85;
  }
  return total ? hit / total : 0;
}

/**
 * How much of `answer` was heard (0–1). 26 Dec (late): a word from another place (computadora for ordenador, elevator
 * for lift) counts as the home word, but only where the answer has that home word (content/regional.ts).
 */
export function spokenMatch(heard: string, answer: string): number {
  const base = matchOnce(heard, answer);
  if (base >= 1) return base;
  const swapped = regionalSwap(heard, answer);
  return swapped ? Math.max(base, matchOnce(swapped.text, answer)) : base;
}

const flat = (s: string) => ` ${s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}' -]/gu, " ").replace(/\s+/g, " ").trim()} `;

/** The heard line with other-place words put back to the home word the answer expects; null if nothing changed. */
export function regionalSwap(heard: string, answer: string): { text: string; swaps: { said: string; home: string }[] } | null {
  const a = flat(answer);
  let h = flat(heard);
  const swaps: { said: string; home: string }[] = [];
  for (const p of [...ES_REGIONAL, ...EN_REGIONAL]) {
    const home = flat(p.home);
    if (!a.includes(home) || h.includes(home)) continue;
    for (const o of p.other) {
      const v = flat(o);
      if (h.includes(v) && !a.includes(v)) {
        h = h.replace(v, home);
        swaps.push({ said: o, home: p.home });
        break;
      }
    }
  }
  return swaps.length ? { text: h.trim(), swaps } : null;
}

/** "«computadora» is Latin American: in Spain, «ordenador». Counted as right." In the screen's language. */
export function regionNote(heard: string, answer: string, ui: "en" | "es"): string | null {
  const s = regionalSwap(heard, answer)?.swaps[0];
  if (!s) return null;
  const spanish = ES_REGIONAL.some((p) => p.home === s.home);
  if (ui === "en") return spanish ? `🌍 «${s.said}» is what many Latin Americans say; in Spain you'll hear «${s.home}». It counts.` : `🌍 «${s.said}» is American English; in London you'll hear «${s.home}». It counts.`;
  return spanish ? `🌍 «${s.said}» se dice mucho en Latinoamérica; en España, «${s.home}». Vale igual.` : `🌍 «${s.said}» es inglés americano; en Londres se dice «${s.home}». Te vale igual.`;
}

/** True when two words differ by one letter: changed, added or missing. */
function oneOff(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let diff = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) (i++, j++);
    else {
      if (++diff > 1) return false;
      if (a.length > b.length) i++;
      else if (b.length > a.length) j++;
      else (i++, j++);
    }
  }
  return diff + (a.length - i) + (b.length - j) <= 1;
}
