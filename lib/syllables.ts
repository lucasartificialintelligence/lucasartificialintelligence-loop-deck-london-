/**
 * Spanish words split into beats, with the strong one marked (19 Dec, Gemini: "show DÍ-game, not di-GA-me").
 * This is a coaching card from the spelling: it shows where the strong beat goes. It does NOT measure where the
 * learner put it; the phone's recogniser can't hear that, and the screen says so.
 *
 * Spelling rules: a written accent marks the strong beat; otherwise words ending in a vowel, n or s lean on the
 * second-last beat, and the rest on the last.
 */
const V = "aeiouáéíóúü";
const STRONG = "aeoáéóíú"; // í and ú with a mark stand apart from their neighbours
const ACCENT = "áéíóú";
const CLUSTERS = new Set(["pl", "pr", "bl", "br", "fl", "fr", "cl", "cr", "gl", "gr", "dr", "tr", "tl", "kr", "kl"]);

type Unit = { s: string; v: boolean };

function units(w: string): Unit[] {
  const out: Unit[] = [];
  for (let i = 0; i < w.length; i++) {
    const c = w[i]!;
    const two = w.slice(i, i + 2);
    const next = w[i + 2] ?? "";
    if (two === "ch" || two === "ll" || two === "rr") {
      out.push({ s: two, v: false });
      i++;
    } else if ((two === "qu" || two === "gu") && "eiéí".includes(next) && next) {
      out.push({ s: two, v: false });
      i++;
    } else if (c === "y" && i === w.length - 1 && i > 0) out.push({ s: c, v: true });
    else out.push({ s: c, v: V.includes(c) });
  }
  return out;
}

/** Two vowels side by side: one beat (a glide) unless both are strong. */
const together = (a: string, b: string) => !(STRONG.includes(a) && STRONG.includes(b)) && a !== b;

export function syllables(word: string): { parts: string[]; strong: number } {
  const w = word.toLowerCase();
  if (!/[a-záéíóúüñ]/.test(w)) return { parts: [word], strong: 0 };
  const u = units(w);
  // Group into: onset consonants + vowel cluster (nucleus), splitting vowel runs on hiatus.
  const nuclei: { from: number; to: number }[] = [];
  for (let i = 0; i < u.length; i++) {
    if (!u[i]!.v) continue;
    const start = i;
    while (i + 1 < u.length && u[i + 1]!.v && together(u[i]!.s, u[i + 1]!.s)) i++;
    nuclei.push({ from: start, to: i });
  }
  if (nuclei.length <= 1) return { parts: [word], strong: 0 };
  // Where each beat begins.
  const starts = [0];
  for (let k = 1; k < nuclei.length; k++) {
    const a = nuclei[k - 1]!.to + 1;
    const b = nuclei[k]!.from; // consonants between: a .. b-1
    const cons = u.slice(a, b).map((x) => x.s);
    let take: number; // how many consonants join the next beat
    if (cons.length === 0) take = 0;
    else if (cons.length === 1) take = 1;
    else {
      const lastTwo = cons.slice(-2).join("");
      take = CLUSTERS.has(lastTwo) ? 2 : 1;
      if (cons.length >= 4) take = 2;
    }
    starts.push(b - take);
  }
  // Back to the original letters (keep the learner's capitals).
  const pos: number[] = [];
  let p = 0;
  for (const x of u) {
    pos.push(p);
    p += x.s.length;
  }
  const parts = starts.map((s, k) => word.slice(pos[s]!, k + 1 < starts.length ? pos[starts[k + 1]!]! : word.length));
  const marked = parts.findIndex((x) => [...x.toLowerCase()].some((c) => ACCENT.includes(c)));
  const last = w.replace(/[^a-záéíóúüñ]/g, "").slice(-1);
  const strong = marked >= 0 ? marked : "aeiouns".includes(last) ? parts.length - 2 : parts.length - 1;
  return { parts, strong };
}

/** Each word of a line, split into beats (one-beat words stay whole). */
export const beatsOf = (line: string) =>
  line
    .split(/\s+/)
    .map((w) => w.replace(/^[¿¡«"(]+|[.,!?»")…;:]+$/g, ""))
    .filter(Boolean)
    .map((w) => ({ word: w, ...syllables(w), marked: /[áéíóú]/i.test(w) }));
