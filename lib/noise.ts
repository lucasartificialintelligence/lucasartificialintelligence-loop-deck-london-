/**
 * How noisy is it around you? (26 Dec, late, Gemini: "detect train or street noise before opening the mic".) Listens
 * for about a second before the mic test, with the phone's own noise cleaning off so the real background is heard,
 * and turns it into one number: the typical loudness in dBFS (0 is the loudest a mic can give; a quiet room is around
 * −60). Nothing is recorded or kept: only "quiet", "busy" or "loud" is remembered, with the mic test.
 */
export type Noise = "quiet" | "busy" | "loud";

/** From the typical (median) loudness of the background. Starting values, to tune with real phones. */
export function noiseLevel(db: number): Noise {
  if (db >= -32) return "loud";
  if (db >= -45) return "busy";
  return "quiet";
}

/** The typical level of a run of frame loudnesses (RMS, 0–1), in dBFS: the median, so one bang doesn't count. */
export function medianDb(rms: number[]): number {
  const xs = rms.filter((x) => x > 0).sort((a, b) => a - b);
  if (!xs.length) return -100;
  const m = xs[Math.floor(xs.length / 2)]!;
  return Math.max(-100, 20 * Math.log10(m));
}

/** Listen to the background for `ms` (default 1.2 s). Resolves to null if the mic can't be opened. */
export async function measureNoise(ms = 1200): Promise<{ db: number; level: Noise } | null> {
  if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) return null;
  let stream: MediaStream | null = null;
  let ctx: AudioContext | null = null;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new AC();
    if (ctx.state === "suspended") await ctx.resume().catch(() => undefined);
    const an = ctx.createAnalyser();
    an.fftSize = 2048;
    ctx.createMediaStreamSource(stream).connect(an);
    const buf = new Float32Array(an.fftSize);
    const rms: number[] = [];
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      await new Promise((r) => setTimeout(r, 50));
      an.getFloatTimeDomainData(buf);
      let s = 0;
      for (const v of buf) s += v * v;
      rms.push(Math.sqrt(s / buf.length));
    }
    const db = medianDb(rms);
    return { db, level: noiseLevel(db) };
  } catch {
    return null;
  } finally {
    stream?.getTracks().forEach((t) => t.stop());
    void ctx?.close().catch(() => undefined);
  }
}
