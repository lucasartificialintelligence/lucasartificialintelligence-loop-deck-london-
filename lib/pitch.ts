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
