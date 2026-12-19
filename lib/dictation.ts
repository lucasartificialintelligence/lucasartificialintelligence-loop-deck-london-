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

export type DictRecord = { right: number; of: number; at: string };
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
