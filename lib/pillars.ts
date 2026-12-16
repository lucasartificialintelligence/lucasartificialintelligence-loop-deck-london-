/**
 * The four parts of pronunciation, estimated on the phone from what it can honestly measure:
 *
 *   sound      the words heard, less each Spanish-sound habit the transcript shows (espeak, missing -s, I have 25 years).
 *              Not a phoneme score: that needs a pronunciation service (/api/score, off).
 *   connected  the London glue: pace without gaps, words run together, the street form (gonna, hafta) where it fits
 *   rhythm     on the beat (rhythm drills), like the recorded model (when there is one), or the stress contrast
 *   tune       the end of the line falling, rising or fall-rising as it should; or simply how much the voice moves
 */
import type { Attempt, Tune } from "./types";
import type { HeardTune } from "./pitch";

const SOUND_TAGS = new Set(["e-before-s", "th", "silent-h", "dark-l", "diphthong", "final-s", "final-consonant", "age"]);
const clamp = (x: number) => Math.max(0, Math.min(100, Math.round(x)));

export function pillars(a: Pick<Attempt, "scores" | "flags" | "street" | "timing">, o: { contrast?: number | null; heardTune?: HeardTune | null; wanted?: Tune | null; movement?: number | null }): NonNullable<Attempt["pillars"]> {
  const soundFlags = a.flags.filter((f) => SOUND_TAGS.has(f.tag)).length;
  const sound = clamp(a.scores.accuracy - soundFlags * 12);
  const connected = clamp(a.scores.flow * 0.7 + a.scores.completeness * 0.3 + (a.street ? 10 : 0) - a.timing.pauses * 5);
  const rhythm = a.scores.rhythm ?? o.contrast ?? null;
  let tune: number | null = null;
  if (o.wanted && o.heardTune) tune = o.heardTune === o.wanted ? 100 : o.heardTune === "flat" ? 55 : o.wanted === "fall-rise" && o.heardTune === "rise" ? 70 : 35;
  else if (o.movement !== null && o.movement !== undefined && o.movement > 0) tune = clamp((o.movement / 3) * 100);
  return { sound, connected, rhythm, tune };
}
