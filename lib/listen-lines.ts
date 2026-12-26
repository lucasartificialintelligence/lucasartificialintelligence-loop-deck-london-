/**
 * Lines for the listening room (26 Dec, #14): every line of every film on the course, with its translation and the
 * gaps to fill. Deterministic per index, so tests can check them.
 */
import { FILMS } from "@/content/films";
import { gapIndexes } from "@/lib/gapfill";
import { tokens } from "@/content/readings";

export type LLine = { text: string; tr: string; from: string; gaps: number[]; level: string };

export function listenLines(course: "en" | "es"): LLine[] {
  return FILMS.filter((f) => f.lang === course).flatMap((f) =>
    f.beats
      .filter((b) => tokens(b.text).length >= 4)
      .map((b) => ({ text: b.text, tr: b.tr, from: f.title, level: f.level, gaps: gapIndexes(b.text, course, f.level.startsWith("A") ? "beginner" : "intermediate") }))
      .filter((l) => l.gaps.length > 0),
  );
}

/** The three speeds, and what each sounds like. */
export const SPEEDS = [
  { rate: 0.8, en: "Slow", es: "Despacio" },
  { rate: 1, en: "Normal", es: "Normal" },
  { rate: 1.2, en: "Fast", es: "Rápido" },
] as const;

/** Spanish accents from the device's own voices (#15). If a device has no voice for one, it uses its nearest. */
export const ACCENTS = [
  { flavour: "spain", en: "🇪🇸 Spain", es: "🇪🇸 España" },
  { flavour: "neutral", en: "🇲🇽 Mexico and Latin America", es: "🇲🇽 México y Latinoamérica" },
  { flavour: "rioplatense", en: "🇦🇷 Argentina and Uruguay", es: "🇦🇷 Argentina y Uruguay" },
  { flavour: "andean", en: "🇨🇴 Colombia, Peru, Ecuador", es: "🇨🇴 Colombia, Perú, Ecuador" },
  { flavour: "caribbean", en: "🇨🇺 The Caribbean", es: "🇨🇺 El Caribe" },
] as const;
