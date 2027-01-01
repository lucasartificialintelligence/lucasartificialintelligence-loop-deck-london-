/**
 * Live pitch tracking for the intonation trainer (1 Jan, #11). The phone follows the rise and fall of your voice while you
 * speak, live, in the browser. Loop Deck keeps no recordings of your voice: the frames are read and dropped. Autocorrelation on short frames; frames too quiet to
 * be voice count as gaps. Pure helpers (detect, shapeOf) are exported for tests.
 */

/** The voice's pitch in Hz for one frame, or null when it's too quiet or not voiced. */
export function detectPitch(buf: Float32Array, rate: number): number | null {
  let rms = 0;
  for (const v of buf) rms += v * v;
  rms = Math.sqrt(rms / buf.length);
  if (rms < 0.01) return null;
  const minLag = Math.floor(rate / 400); // 400 Hz top
  const maxLag = Math.floor(rate / 70); // 70 Hz bottom
  let best = -1;
  let bestLag = 0;
  for (let lag = minLag; lag <= maxLag; lag++) {
    let c = 0;
    for (let i = 0; i + lag < buf.length; i++) c += buf[i]! * buf[i + lag]!;
    if (c > best) {
      best = c;
      bestLag = lag;
    }
  }
  let e = 0;
  for (const v of buf) e += v * v;
  return bestLag && best / e > 0.3 ? rate / bestLag : null;
}

/** Rising or falling at the end: the last fifth of the voiced contour against the middle. */
export function shapeOf(contour: (number | null)[]): "rise" | "fall" | "flat" | "none" {
  const v = contour.filter((x): x is number => x !== null);
  if (v.length < 8) return "none";
  const end = v.slice(Math.floor(v.length * 0.8));
  const mid = v.slice(Math.floor(v.length * 0.3), Math.floor(v.length * 0.7));
  const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const ratio = avg(end) / avg(mid);
  return ratio > 1.08 ? "rise" : ratio < 0.93 ? "fall" : "flat";
}

/** Follow the voice for `ms`, calling onPitch each frame. Resolves to the contour; null if the mic won't open. */
export async function trackPitch(ms: number, onPitch: (hz: number | null) => void, signal?: AbortSignal): Promise<(number | null)[] | null> {
  if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) return null;
  let stream: MediaStream | null = null;
  let ctx: AudioContext | null = null;
  const out: (number | null)[] = [];
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: false } });
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new AC();
    if (ctx.state === "suspended") await ctx.resume().catch(() => undefined);
    const an = ctx.createAnalyser();
    an.fftSize = 2048;
    ctx.createMediaStreamSource(stream).connect(an);
    const buf = new Float32Array(an.fftSize);
    const t0 = Date.now();
    while (Date.now() - t0 < ms && !signal?.aborted) {
      await new Promise((r) => setTimeout(r, 40));
      an.getFloatTimeDomainData(buf);
      const p = detectPitch(buf, ctx.sampleRate);
      out.push(p);
      onPitch(p);
    }
    return out;
  } catch {
    return null;
  } finally {
    stream?.getTracks().forEach((t) => t.stop());
    void ctx?.close().catch(() => undefined);
  }
}
