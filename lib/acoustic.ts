/**
 * Checks on the sound itself, not the transcript. Speech recognition often tidies a Spanish-speaker habit away ("espeak"
 * comes back as "speak"), so two habits are also listened for in the signal, from loudness and how hissy each 20 ms
 * frame is (zero-crossing rate: s and sh are hissy, vowels are not):
 *
 *   e before s   a target starting with s + consonant (speak, street, Spanish) whose first sound is a vowel, with the
 *                hiss only arriving after it
 *   final s      a target ending in -s (works, it's, thanks) whose voice ends with no hiss at all
 *
 * Estimates from a phone mic: they add a flag with a gentle note, never change the score.
 */
const LOUD = 0.02;
const HISS = 0.18;
const VOWEL = 0.09;

/** The first frame with a voice in it, or -1. */
const onset = (levels: number[]) => levels.findIndex((l) => l > LOUD);

/** Starts on a vowel (two or more low-hiss voiced frames) before the first hissy frame, within the first 300 ms. */
export function vowelBeforeS(levels: number[], zcr: number[]): boolean | null {
  const a = onset(levels);
  if (a < 0 || zcr.length < a + 6) return null;
  let vowels = 0;
  for (let i = a; i < Math.min(levels.length, a + 15); i++) {
    if (zcr[i]! >= HISS) return vowels >= 2;
    if (levels[i]! > LOUD && zcr[i]! < VOWEL) vowels++;
  }
  return null;
}

/** Any hiss in the last 200 ms of the voice (or just after it). */
export function endsWithHiss(levels: number[], zcr: number[]): boolean | null {
  let b = levels.length - 1;
  while (b > 0 && levels[b]! <= LOUD * 0.5) b--;
  if (b < 10) return null;
  for (let i = Math.max(0, b - 10); i <= Math.min(levels.length - 1, b + 3); i++) if (zcr[i]! >= HISS && levels[i]! > LOUD * 0.3) return true;
  return false;
}

const S_CLUSTER = /^s[ptkcmnlw]/i;

/** The habit flags the sound adds, for a target and what was recognised. */
export function acousticFlags(o: { target: string; heard: string; levels: number[]; zcr: number[] }): { tag: "e-before-s" | "final-s"; note: string }[] {
  const t = o.target.toLowerCase().replace(/[^a-z' ]/g, " ").trim().split(/\s+/);
  const h = o.heard.toLowerCase().replace(/[^a-z' ]/g, " ").trim().split(/\s+/);
  const out: { tag: "e-before-s" | "final-s"; note: string }[] = [];
  // Only when the learner started on the target's first word (not with "let me think…").
  if (t[0] && S_CLUSTER.test(t[0]) && h[0] === t[0] && vowelBeforeS(o.levels, o.zcr)) out.push({ tag: "e-before-s", note: `Sonó una «e» antes de «${t[0]}». Empieza directo en la s: ssss-${t[0].slice(1)}.` });
  const last = t[t.length - 1] || "";
  if (/(s|ts|ks)$/.test(last) && !/ss$/.test(last) && h[h.length - 1] === last && endsWithHiss(o.levels, o.zcr) === false) out.push({ tag: "final-s", note: `No se oyó la -s de «${last}». Termínala con un siseo corto.` });
  return out;
}
