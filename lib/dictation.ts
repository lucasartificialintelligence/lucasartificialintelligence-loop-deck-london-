/**
 * Dictation (19 Dec): hear a line of a scene (twice: normal, then slower), type what you heard, see it word by word.
 * Trains the link between sounds and spelling. The lines are the scene's model answers, in the language being learnt.
 * Results stay on this device (loopdeck.dict.<hack>), best kept, for class work.
 */
export type Mark = "ok" | "accent" | "wrong" | "missing";
export type Marked = { word: string; mark: Mark; typed?: string };

const plain = (w: string) => w.toLowerCase().replace(/[¿?¡!.,;:«»"“”()]/g, "").replace(/’/g, "'");
const bare = (w: string) => plain(w).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const words = (s: string) => s.split(/\s+/).map(plain).filter(Boolean);

/** The lines to write: each turn's first model answer, without repeats, up to 6. */
export function dictationLines(turns: { answers: string[] }[]): string[] {
  return [...new Set(turns.map((t) => t.answers[0]!).filter(Boolean))].slice(0, 6);
}

/**
 * Word by word against the line. Aligned by edit distance so one missed word doesn't mark the rest wrong. "accent": the
 * right word with an accent (or ñ) missing or extra.
 */
export function markDictation(typed: string, target: string): { marks: Marked[]; extra: string[]; right: boolean; slips: number } {
  const t = target.split(/\s+/).filter((w) => plain(w));
  const tw = t.map(plain).filter(Boolean);
  const yw = words(typed);
  const n = tw.length;
  const m = yw.length;
  const same = (a: string, b: string) => (a === b ? 0 : bare(a) === bare(b) ? 0.5 : 1);
  const d: number[][] = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) d[i]![j] = Math.min(d[i - 1]![j]! + 1, d[i]![j - 1]! + 1, d[i - 1]![j - 1]! + same(tw[i - 1]!, yw[j - 1]!));
  const marks: Marked[] = [];
  const extra: string[] = [];
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && d[i]![j] === d[i - 1]![j - 1]! + same(tw[i - 1]!, yw[j - 1]!)) {
      const s = same(tw[i - 1]!, yw[j - 1]!);
      marks.unshift({ word: t[i - 1] ?? tw[i - 1]!, mark: s === 0 ? "ok" : s === 0.5 ? "accent" : "wrong", typed: yw[j - 1] });
      i--;
      j--;
    } else if (i > 0 && d[i]![j] === d[i - 1]![j]! + 1) {
      marks.unshift({ word: t[i - 1] ?? tw[i - 1]!, mark: "missing" });
      i--;
    } else {
      extra.unshift(yw[j - 1]!);
      j--;
    }
  }
  const slips = marks.filter((x) => x.mark === "accent").length;
  return { marks, extra, right: marks.every((x) => x.mark === "ok" || x.mark === "accent") && !extra.length, slips };
}

export type DictRecord = { right: number; of: number; at: string; /** accent slips across the lines (19 Dec) */ slips?: number };
const key = (hack: string) => `loopdeck.dict.${hack}`;
export function loadDict(hack: string): DictRecord | null {
  try {
    return JSON.parse(localStorage.getItem(key(hack)) || "null") as DictRecord | null;
  } catch {
    return null;
  }
}
export function saveDict(hack: string, r: DictRecord): void {
  try {
    const prev = loadDict(hack);
    if (!prev || r.right >= prev.right) localStorage.setItem(key(hack), JSON.stringify(r));
  } catch {
    /* private mode */
  }
}

/**
 * Why a word slipped (19 Dec, Gemini: "say why esperé went amber"): one plain tip per word, no grammar terms. Spanish
 * spelling traps for the Spanish course, a few English ones for the English course. Null when there's no clear pattern.
 */
export function tipFor(target: string, typed: string | undefined, lang: "en" | "es", ui: "en" | "es"): string | null {
  const T = plain(target);
  const Y = plain(typed ?? "");
  const en = ui === "en";
  const swap = (a: RegExp, b: string) => !!Y && T.replace(a, b) === Y.replace(a, b);
  if (lang === "es") {
    if (bare(T) === bare(Y)) return en ? `This word has an accent mark: «${target}».` : `Esta palabra lleva tilde: «${target}».`;
    if (T.startsWith("h") && Y === T.slice(1)) return en ? `The h is silent in Spanish: you hear «${T.slice(1)}», you write «${T}».` : `La h no suena: oyes «${T.slice(1)}», escribes «${T}».`;
    if (swap(/v/g, "b")) return en ? `B and v sound the same in Spanish: «${T}».` : `La b y la v suenan igual: «${T}».`;
    if (swap(/ll/g, "y")) return en ? `Ll and y sound alike: «${T}».` : `La ll y la y suenan parecido: «${T}».`;
    if (swap(/g(?=[ei])/g, "j")) return en ? `Before e and i, g sounds like j: «${T}».` : `Delante de e, i, la g suena como j: «${T}».`;
    if (swap(/z|c(?=[ei])/g, "s")) return en ? `C, z and s can sound alike: «${T}».` : `La c, la z y la s pueden sonar igual: «${T}».`;
    if (swap(/rr/g, "r")) return en ? `The strong rolled r between vowels is written rr: «${T}».` : `La r fuerte entre vocales se escribe rr: «${T}».`;
    if (swap(/ñ/g, "n")) return en ? `Ñ sounds like «ny»: «${T}».` : `La ñ suena como «ny»: «${T}».`;
    if (swap(/qu(?=[ei])|c(?=[aou])|k/g, "k")) return en ? `The k sound is written c or qu: «${T}».` : `El sonido k se escribe c o qu: «${T}».`;
    return null;
  }
  if (/ed$/.test(T) && (Y === T.slice(0, -2) || Y === T.slice(0, -1))) return en ? `The -ed at the end is barely heard, but it's written: «${T}».` : `La -ed del final casi no se oye, pero se escribe: «${T}».`;
  if (/(.)\1/.test(T) && T.replace(/(.)\1/g, "$1") === Y.replace(/(.)\1/g, "$1")) return en ? `Double letter: «${T}».` : `Letra doble: «${T}».`;
  if (/^(k|w)/.test(T) && Y === T.slice(1)) return en ? `Silent first letter: «${T}».` : `La primera letra no suena: «${T}».`;
  if (swap(/th/g, "d") || swap(/th/g, "t") || swap(/th/g, "f")) return en ? `That sound is written th: «${T}».` : `Ese sonido se escribe th: «${T}».`;
  return null;
}
