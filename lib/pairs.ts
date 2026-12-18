/**
 * The ear trainer (18 Dec, Gemini on the sounds hub: "minimal pairs for the real traps… hides the spelling first so
 * learners can't cheat by reading; they tap which sound they heard before seeing the mouth cue"). Two words that differ
 * by one sound; the phone says one; you pick it by its meaning, then the spelling and the mouth are shown.
 * Ears first, before the mic tries to score anything. Pure data and logic.
 */
import type { MouthKind } from "./mouth";
import type { AlphaLang } from "./alphabet";

export type Side = { word: string; means: string; pic: string; mouth: MouthKind };
export type Pair = { a: Side; b: Side; tip: string };

const S = (word: string, means: string, pic: string, mouth: MouthKind): Side => ({ word, means, pic, mouth });

/** Spanish pairs, explained in English (the traps English speakers meet). */
const ES: Pair[] = [
  { a: S("pero", "but", "🤷", "tap"), b: S("perro", "dog", "🐶", "trill"), tip: "One quick tap is pero; a rolled rr is perro." },
  { a: S("caro", "expensive", "💸", "tap"), b: S("carro", "cart", "🛒", "trill"), tip: "Tap for caro, roll for carro." },
  { a: S("cero", "zero", "0️⃣", "tap"), b: S("cerro", "hill", "⛰️", "trill"), tip: "Same again: one tap, or a roll." },
  { a: S("papa", "potato", "🥔", "open"), b: S("papá", "dad", "👨", "open"), tip: "PA-pa is a potato; pa-PÁ is dad. Only the beat changes." },
  { a: S("hablo", "I speak", "🗣️", "round"), b: S("habló", "he spoke", "⏪", "round"), tip: "HA-blo is now; ha-BLÓ is the past." },
  { a: S("esta", "this", "👇", "s"), b: S("está", "it is", "📍", "s"), tip: "ES-ta points at something; es-TÁ says where or how." },
  { a: S("mesa", "table", "🪑", "spread"), b: S("misa", "mass (church)", "⛪", "spread"), tip: "A pure e against a pure i: don't let them slide." },
  { a: S("peso", "weight", "⚖️", "lipsClosed"), b: S("beso", "kiss", "💋", "lipsSoft"), tip: "p has no hum; b hums, with the lips barely touching." },
  { a: S("pollo", "chicken", "🍗", "palatal"), b: S("polo", "ice lolly", "🍭", "tipRidge"), tip: "ll sounds like the y in yes; l is a plain l." },
  { a: S("cana", "grey hair", "👴", "tipRidge"), b: S("caña", "small beer", "🍺", "palatal"), tip: "ñ is «ny», as in canyon." },
];

/** English pairs, explained in Spanish (the traps Spanish speakers meet). */
const EN: Pair[] = [
  { a: S("ship", "barco", "🚢", "schwa"), b: S("sheep", "oveja", "🐑", "spread"), tip: "Corta y relajada en ship; larga, sonriendo, en sheep." },
  { a: S("full", "lleno", "🍽️", "schwa"), b: S("fool", "tonto", "🤪", "round"), tip: "Corta en full; larga y redonda en fool." },
  { a: S("think", "pensar", "🤔", "teeth"), b: S("sink", "fregadero", "🚰", "s"), tip: "th: la lengua entre los dientes. s: la lengua dentro." },
  { a: S("three", "tres", "3️⃣", "teeth"), b: S("tree", "árbol", "🌳", "stop"), tip: "th sopla entre los dientes; t cierra y suelta." },
  { a: S("very", "muy", "💯", "lipTeeth"), b: S("berry", "baya", "🫐", "lipsSoft"), tip: "v: los dientes sobre el labio. b: los dos labios." },
  { a: S("hat", "sombrero", "🎩", "breath"), b: S("at", "en", "📍", "silent"), tip: "La h inglesa es un soplo. Sin ella, hat suena at." },
  { a: S("cat", "gato", "🐱", "open"), b: S("cut", "cortar", "✂️", "schwa"), tip: "cat abre mucho; cut es corta y relajada." },
  { a: S("live", "vivir", "🏠", "schwa"), b: S("leave", "irse", "🚪", "spread"), tip: "Corta en live; larga en leave." },
  { a: S("she", "ella", "👩", "palatal"), b: S("see", "ver", "👀", "s"), tip: "sh: los labios hacia fuera, como para pedir silencio. s: un silbido." },
  { a: S("year", "año", "📅", "palatal"), b: S("ear", "oreja", "👂", "spread"), tip: "year empieza con una y suave, como «ye»." },
];

export const PAIRS: Record<AlphaLang, Pair[]> = { es: ES, en: EN };

/** A round of n questions from a seed: each picks a pair and which of its two words is said. Pairs don't repeat until all are used. */
export function round(lang: AlphaLang, n: number, seed: number): { pair: number; side: "a" | "b" }[] {
  let x = (seed >>> 0) || 1;
  const rnd = () => ((x = (x * 1103515245 + 12345) >>> 0) / 2 ** 32);
  const order = PAIRS[lang].map((_, i) => i);
  const out: { pair: number; side: "a" | "b" }[] = [];
  while (out.length < n) {
    const deck = [...order];
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [deck[i], deck[j]] = [deck[j]!, deck[i]!];
    }
    for (const p of deck) if (out.length < n) out.push({ pair: p, side: rnd() < 0.5 ? "a" : "b" });
  }
  return out;
}
