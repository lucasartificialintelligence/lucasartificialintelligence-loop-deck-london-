/** The listening game's choices (components/EarCheck.tsx): the target plus close wrong ones. */
/** Small words that change the meaning: swap one for another to make a close wrong choice. */
const GROUPS: Record<"en" | "es", string[][]> = {
  en: [
    ["him", "her", "them", "you", "me", "us"],
    ["he", "she", "they", "we"],
    ["is", "are", "was", "were"],
    ["do", "does", "did"],
    ["good", "well", "bad", "badly"],
    ["this", "that", "these", "those"],
    ["a", "the"],
    ["for", "to", "since"],
    ["best", "worst", "better"],
  ],
  es: [
    ["le", "les", "me", "te", "nos"],
    ["lo", "la", "los", "las"],
    ["el", "la"],
    ["era", "fui", "estaba", "estuve"],
    ["para", "por"],
    ["bueno", "bien", "malo", "mal"],
    ["tú", "te", "ti"],
    ["eres", "estás"],
    ["mejor", "peor", "mejores"],
    ["hay", "había", "habrá", "habría"],
    ["he", "has", "ha"],
    ["al", "a la", "del"],
  ],
};

export function shuffle<X>(xs: X[]): X[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}
export const words = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}' ]/gu, " ").split(/\s+/).filter(Boolean);
const alike = (a: string, b: string) => {
  const A = new Set(words(a));
  return words(b).filter((w) => A.has(w)).length / Math.max(A.size, 1);
};
const keepCase = (orig: string, w: string) => (orig[0] && orig[0] === orig[0].toUpperCase() && orig[0] !== orig[0].toLowerCase() ? w[0]!.toUpperCase() + w.slice(1) : w);

/** The sentence with one small word swapped, for each other word in its group (first group that matches). */
export function swaps(target: string, lang: "en" | "es"): string[] {
  for (const g of GROUPS[lang]) {
    for (const w of g) {
      const re = new RegExp(`(^|[\\s¿¡,])(${w})(?=[\\s.,!?]|$)`, "i");
      const m = re.exec(target);
      if (!m) continue;
      return g.filter((x) => x !== w.toLowerCase()).map((x) => target.slice(0, m.index + m[1]!.length) + keepCase(m[2]!, x) + target.slice(m.index + m[0].length));
    }
  }
  return [];
}

export function makeRound(pool: string[], lang: "en" | "es"): { target: string; options: string[] } {
  const target = pool[Math.floor(Math.random() * pool.length)]!;
  const close = shuffle(swaps(target, lang)).slice(0, 3);
  const others = pool.filter((p) => p !== target && !close.includes(p)).sort((a, b) => alike(target, b) - alike(target, a));
  const options = shuffle([target, ...[...close, ...others].slice(0, 3)]);
  return { target, options };
}

