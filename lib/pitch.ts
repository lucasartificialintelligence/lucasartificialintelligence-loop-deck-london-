/**
 * Pitch: how the voice rises and falls. A London sentence jumps up on the stressed word and drops away; a flat, even
 * line is a sign of Spanish rhythm. Measured by autocorrelation on short frames (75–400 Hz, a speaking voice), then
 * turned into semitones around the speaker's own middle, so a deep and a high voice can be compared shape for shape.
 */

/** The pitch of one frame in Hz, or 0 when it is quiet or not voiced. */
export function pitchOf(frame: Float32Array, rate: number): number {
  let energy = 0;
  for (const v of frame) energy += v * v;
  if (Math.sqrt(energy / frame.length) < 0.015) return 0;
  const minLag = Math.floor(rate / 400);
  const maxLag = Math.min(frame.length - 1, Math.floor(rate / 75));
  let best = 0;
  let bestLag = 0;
  const n = Math.min(frame.length, 1024);
  for (let lag = minLag; lag <= maxLag; lag++) {
    let s = 0;
    for (let i = 0; i + lag < n; i += 2) s += frame[i]! * frame[i + lag]!;
    if (s > best) {
      best = s;
      bestLag = lag;
    }
  }
  return bestLag ? rate / bestLag : 0;
}

/** Pitch every 40 ms across a recording. */
export function contour(samples: Float32Array, rate: number): number[] {
  const hop = Math.floor(rate * 0.04);
  const size = Math.min(2048, Math.floor(rate * 0.04) * 2);
  const out: number[] = [];
  for (let i = 0; i + size <= samples.length; i += hop) out.push(pitchOf(samples.subarray(i, i + size), rate));
  return out;
}

/** Semitones from the speaker's median, voiced frames only (unvoiced kept as null), trimmed to the speech. */
export function shape(hz: number[]): (number | null)[] {
  const voiced = hz.filter((h) => h > 0).sort((a, b) => a - b);
  if (voiced.length < 5) return [];
  const mid = voiced[Math.floor(voiced.length / 2)]!;
  let a = 0, b = hz.length - 1;
  while (a < b && !hz[a]) a++;
  while (b > a && !hz[b]) b--;
  return hz.slice(a, b + 1).map((h) => (h > 0 ? Math.max(-12, Math.min(12, 12 * Math.log2(h / mid))) : null));
}

/** How much the voice moves: the spread of the semitone shape. Flat speech is under about 2. */
export function movement(sh: (number | null)[]): number {
  const v = sh.filter((x): x is number => x !== null);
  if (v.length < 5) return 0;
  const m = v.reduce((a, b) => a + b, 0) / v.length;
  return Math.round(Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length) * 10) / 10;
}

export type HeardTune = "fall" | "rise" | "fall-rise" | "flat";

/**
 * The tune at the end of a line: falling (decided, a statement), rising (checking, a yes/no question), fall-rise (the
 * polite British "I hear you, but…"), or flat. Read from the last stretch of voiced speech, in semitones.
 */
export function tuneOf(sh: (number | null)[]): HeardTune | null {
  const v = sh.filter((x): x is number => x !== null);
  if (v.length < 8) return null;
  // The last 60% of the voiced line: where the main stress and the final tune live.
  const tail = v.slice(-Math.max(8, Math.min(25, Math.round(v.length * 0.6))));
  const third = Math.max(2, Math.floor(tail.length / 3));
  const avg = (a: number[]) => a.reduce((s, x) => s + x, 0) / a.length;
  const start = avg(tail.slice(0, third));
  const end = avg(tail.slice(-third));
  let peakAt = 0;
  for (let i = 1; i < tail.length; i++) if (tail[i]! > tail[peakAt]!) peakAt = i;
  let lowAt = peakAt;
  for (let i = peakAt + 1; i < tail.length; i++) if (tail[i]! < tail[lowAt]!) lowAt = i;
  const peak = tail[peakAt]!;
  const low = tail[lowAt]!;
  // Down from the stressed peak to a dip, then back up at the very end (but not as high as the peak).
  if (lowAt > peakAt && lowAt < tail.length - 2 && peak - low >= 1.5 && end - low >= 1.2 && end < peak) return "fall-rise";
  if (end - start <= -1.5) return "fall";
  if (end - start >= 1.5) return "rise";
  return "flat";
}

const TUNE_TIP: Record<"fall" | "rise" | "fall-rise", { en: string; es: string }> = {
  fall: { en: "Let it fall at the end: it sounds decided.", es: "Deja caer la voz al final: suena seguro." },
  rise: { en: "Lift it at the end: you're checking, not telling.", es: "Sube la voz al final: estás preguntando, no afirmando." },
  "fall-rise": { en: "Down, then a little up at the end: that's the polite London tune.", es: "Baja y luego sube un poco al final: así suena educado en Londres." },
};

/** The one thing to say about the tune, when the line wanted one and didn't get it. */
export function tuneTip(heard: HeardTune | null, wanted: "fall" | "rise" | "fall-rise" | null | undefined): { en: string; es: string } | null {
  if (!wanted || !heard || heard === wanted) return null;
  return TUNE_TIP[wanted];
}

/**
 * Dynamic time warping: the learner's pitch curve stretched onto the model's timeline, point by point, so a slower or
 * faster delivery still lines up rise for rise. Gaps (unvoiced) are carried through. Returns a curve the model's length.
 */
export function dtwAlign(model: (number | null)[], take: (number | null)[]): (number | null)[] {
  const n = model.length;
  const m = take.length;
  if (n < 2 || m < 2) return take;
  const v = (x: number | null) => (x === null ? 0 : x);
  const cost = (i: number, j: number) => (model[i] === null || take[j] === null ? 1 : Math.abs(v(model[i]!) - v(take[j]!)));
  const D: number[][] = Array.from({ length: n }, () => new Array<number>(m).fill(Infinity));
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const best = i === 0 && j === 0 ? 0 : Math.min(i ? D[i - 1]![j]! : Infinity, j ? D[i]![j - 1]! : Infinity, i && j ? D[i - 1]![j - 1]! : Infinity);
      D[i]![j] = cost(i, j) + best;
    }
  // Walk back: for each model point, the take point it matched.
  const out: (number | null)[] = new Array(n).fill(null);
  let i = n - 1, j = m - 1;
  while (i >= 0 && j >= 0) {
    if (out[i] === null) out[i] = take[j]!;
    if (i === 0) j--;
    else if (j === 0) i--;
    else {
      const a = D[i - 1]![j - 1]!, b = D[i - 1]![j]!, c = D[i]![j - 1]!;
      if (a <= b && a <= c) (i--, j--);
      else if (b <= c) i--;
      else j--;
    }
  }
  return out;
}
