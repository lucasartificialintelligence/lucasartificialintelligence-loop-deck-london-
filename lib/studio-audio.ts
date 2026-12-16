/**
 * Cleaning a studio take in the browser before it is uploaded, so every voice sits at the same level:
 *
 *   trim       dead air off the start and end, keeping 80 ms before the first word and 120 ms after the last, with a
 *              10 ms fade in and a fade out over the tail, so no take starts or ends with a click
 *   room       the take's background noise is measured, so the studio can warn when one take's room sounds different
 *   level      to the same loudness: an RMS of −16 dBFS (close to the −16 LUFS podcasts use for speech; true LUFS adds a
 *              frequency weighting this skips), never past −1 dBFS peak
 *   format     mono, 24 kHz, 16-bit WAV: clean, plays everywhere, about 48 KB a second
 *
 * The pure parts (trim, level, WAV) are separate so they can be tested; `processTake` does the browser's decoding.
 */

export const TARGET_RMS_DB = -16;
export const PEAK_CEILING_DB = -1;
export const OUT_RATE = 24000;

const db = (x: number) => 20 * Math.log10(Math.max(1e-9, x));
const fromDb = (d: number) => 10 ** (d / 20);

/** Where the speech starts and ends: 10 ms frames louder than 5% of the loudest (and above a floor), plus padding. */
export function trimBounds(x: Float32Array, rate: number, headMs = 80, tailMs = 120): { start: number; end: number } {
  const hop = Math.max(1, Math.floor(rate / 100));
  const rms: number[] = [];
  for (let i = 0; i < x.length; i += hop) {
    let s = 0;
    const e = Math.min(x.length, i + hop);
    for (let k = i; k < e; k++) s += x[k]! * x[k]!;
    rms.push(Math.sqrt(s / Math.max(1, e - i)));
  }
  const loud = Math.max(0, ...rms);
  const floor = Math.max(0.008, loud * 0.05);
  let a = rms.findIndex((v) => v > floor);
  if (a < 0) return { start: 0, end: x.length };
  let b = rms.length - 1;
  while (b > a && rms[b]! <= floor) b--;
  const head = Math.floor((headMs / 1000) * rate);
  const tail = Math.floor((tailMs / 1000) * rate);
  return { start: Math.max(0, a * hop - head), end: Math.min(x.length, (b + 1) * hop + tail) };
}

/** A 10 ms fade in and a fade out over the last `tailMs`, in place. */
export function fadeEdges(x: Float32Array, rate: number, tailMs = 120): Float32Array {
  const fin = Math.min(x.length, Math.floor(rate / 100));
  for (let i = 0; i < fin; i++) x[i] = x[i]! * (i / fin);
  const fout = Math.min(x.length, Math.floor((tailMs / 1000) * rate));
  for (let i = 0; i < fout; i++) x[x.length - 1 - i] = x[x.length - 1 - i]! * (i / fout);
  return x;
}

/** The room's noise: the quietest tenth of 10 ms frames, in dBFS (the breath between words, the hum of the fridge). */
export function noiseFloorDb(x: Float32Array, rate: number): number {
  const hop = Math.max(1, Math.floor(rate / 100));
  const rms: number[] = [];
  for (let i = 0; i + hop <= x.length; i += hop) {
    let s = 0;
    for (let k = i; k < i + hop; k++) s += x[k]! * x[k]!;
    rms.push(Math.sqrt(s / hop));
  }
  if (!rms.length) return -Infinity;
  rms.sort((a, b) => a - b);
  return Math.round(db(rms[Math.floor(rms.length * 0.1)]!) * 10) / 10;
}

/** Below this speech level (RMS, before levelling) a take is too far from the mic: levelling it up lifts the room too. */
export const LOW_RMS_DB = -35;
/** Takes whose room noise differs from the session's usual by more than this sound patched together. */
export const ROOM_DRIFT_DB = 6;

/** The gain that brings speech to −16 dBFS RMS without the peak passing −1 dBFS. */
export function levelGain(x: Float32Array): { gain: number; rmsDb: number; peakDb: number; clipped: boolean } {
  let s = 0;
  let peak = 0;
  let clips = 0;
  for (const v of x) {
    s += v * v;
    const a = Math.abs(v);
    if (a > peak) peak = a;
    if (a >= 0.99) clips++;
  }
  const rms = Math.sqrt(s / Math.max(1, x.length));
  if (!rms) return { gain: 1, rmsDb: -Infinity, peakDb: -Infinity, clipped: false };
  const want = fromDb(TARGET_RMS_DB) / rms;
  const ceiling = fromDb(PEAK_CEILING_DB) / Math.max(1e-9, peak);
  return { gain: Math.min(want, ceiling), rmsDb: Math.round(db(rms) * 10) / 10, peakDb: Math.round(db(peak) * 10) / 10, clipped: clips > x.length * 0.0005 && clips > 3 };
}

/** 16-bit mono PCM WAV. */
export function encodeWav(x: Float32Array, rate: number): ArrayBuffer {
  const buf = new ArrayBuffer(44 + x.length * 2);
  const v = new DataView(buf);
  const str = (o: number, t: string) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  str(0, "RIFF");
  v.setUint32(4, 36 + x.length * 2, true);
  str(8, "WAVE");
  str(12, "fmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, rate, true);
  v.setUint32(28, rate * 2, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  str(36, "data");
  v.setUint32(40, x.length * 2, true);
  for (let i = 0; i < x.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i]!)) * 0x7fff, true);
  return buf;
}

export type Cleaned = { blob: Blob; ms: number; cutMs: number; gainDb: number; clipped: boolean; tooQuiet: boolean; rmsDb: number; floorDb: number };

/** Decode a browser recording, trim it, level it, and make the WAV to upload. Browser only. */
export async function processTake(raw: Blob): Promise<Cleaned> {
  const ac = new AudioContext();
  try {
    const decoded = await ac.decodeAudioData(await raw.arrayBuffer());
    // Mono, and down to 24 kHz, in one pass.
    const len = Math.ceil(decoded.duration * OUT_RATE);
    const off = new OfflineAudioContext(1, Math.max(1, len), OUT_RATE);
    const src = off.createBufferSource();
    src.buffer = decoded;
    src.connect(off.destination);
    src.start();
    const mono = (await off.startRendering()).getChannelData(0);
    const { start, end } = trimBounds(mono, OUT_RATE);
    const floorDb = noiseFloorDb(mono, OUT_RATE);
    const cut = mono.slice(start, end);
    const lv = levelGain(cut);
    for (let i = 0; i < cut.length; i++) cut[i] = cut[i]! * lv.gain;
    fadeEdges(cut, OUT_RATE);
    return {
      blob: new Blob([encodeWav(cut, OUT_RATE)], { type: "audio/wav" }),
      ms: Math.round((cut.length / OUT_RATE) * 1000),
      cutMs: Math.round(((mono.length - cut.length) / OUT_RATE) * 1000),
      gainDb: Math.round(db(lv.gain) * 10) / 10,
      clipped: lv.clipped,
      tooQuiet: lv.rmsDb < LOW_RMS_DB,
      rmsDb: lv.rmsDb,
      floorDb,
    };
  } finally {
    void ac.close();
  }
}

/** A published recording's speech level and peak, for the loudness report. Browser only. */
export async function measureStem(url: string): Promise<{ rmsDb: number; peakDb: number; ms: number }> {
  const ac = new AudioContext();
  try {
    const d = await ac.decodeAudioData(await (await fetch(url)).arrayBuffer());
    const x = d.getChannelData(0);
    const { start, end } = trimBounds(x, d.sampleRate, 0, 0);
    const lv = levelGain(x.slice(start, end));
    return { rmsDb: lv.rmsDb, peakDb: lv.peakDb, ms: Math.round(d.duration * 1000) };
  } finally {
    void ac.close();
  }
}

/** Loudness outliers: recordings more than 3 dB from the lesson's median speech level. */
export function loudnessOutliers(levels: { id: string; rmsDb: number }[], tolerance = 3): { median: number; off: { id: string; rmsDb: number; by: number }[] } {
  const xs = levels.map((l) => l.rmsDb).filter(Number.isFinite).sort((a, b) => a - b);
  const median = xs.length ? xs[Math.floor(xs.length / 2)]! : 0;
  return { median, off: levels.filter((l) => Number.isFinite(l.rmsDb) && Math.abs(l.rmsDb - median) > tolerance).map((l) => ({ ...l, by: Math.round((l.rmsDb - median) * 10) / 10 })) };
}
