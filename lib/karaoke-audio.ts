/**
 * The Karaoke Room's band (19 Dec): chords, bass, drums and a soft guide tune, played live by the browser's Web Audio
 * from a song's chord names and notes. No audio files, nothing downloaded, nothing costs. One AudioContext per play,
 * closed on stop. Pop: drums with a pad. Folk (3/4): bass on one, strums on two and three. Rap: a heavier beat and no
 * tune.
 */
import type { Song } from "@/content/karaoke";

const ROOT: Record<string, number> = { C: 60, D: 62, E: 64, F: 65, G: 67, A: 57, B: 59, Bb: 58 };
function chordNotes(name: string): number[] {
  const minor = name.endsWith("m");
  const root = ROOT[minor ? name.slice(0, -1) : name] ?? 60;
  const r = root > 64 ? root - 12 : root;
  return [r, r + (minor ? 3 : 4), r + 7];
}
const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

export type Band = {
  /** Seconds since the song started (the count-in is negative). */
  now: () => number;
  /** Which entry of `order` is playing at song time t, or -1. */
  at: (t: number) => number;
  /** The line played at each step. */
  order: number[];
  lineSec: number;
  lead: number;
  total: number;
  setVolume: (v: number) => void;
  /** How loud the band is right now, in a few frequency bands (0–1 each), for the stage's meter. */
  levels: (n: number) => number[];
  stop: () => void;
  done: Promise<void>;
};

export function playSong(s: Song, o: { rate: number; from?: number; to?: number; loops?: number; guide?: boolean; volume?: number }): Band {
  const AC = (window as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext }).AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AC();
  void ctx.resume();
  const master = ctx.createGain();
  master.gain.value = o.volume ?? 0.8;
  const comp = ctx.createDynamicsCompressor();
  master.connect(comp).connect(ctx.destination);
  const an = ctx.createAnalyser();
  an.fftSize = 64;
  an.smoothingTimeConstant = 0.7;
  comp.connect(an);
  const bins = new Uint8Array(an.frequencyBinCount);

  const beat = 60 / (s.bpm * o.rate);
  const bar = beat * s.meter;
  const lineSec = bar * 2;
  const lead = bar; // one bar of count-in
  const from = o.from ?? 0;
  const to = o.to ?? s.lines.length;
  const order: number[] = [];
  for (let k = 0; k < (o.loops ?? 1); k++) for (let i = from; i < to; i++) order.push(i);
  const total = lead + order.length * lineSec + bar;
  const t0 = ctx.currentTime + 0.15;

  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const nd = noise.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

  const env = (g: GainNode, at: number, peak: number, attack: number, len: number) => {
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(peak, at + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, at + len);
  };
  const tone = (m: number, at: number, len: number, type: OscillatorType, peak: number, attack = 0.01) => {
    const os = ctx.createOscillator();
    const g = ctx.createGain();
    os.type = type;
    os.frequency.value = hz(m);
    env(g, at, peak, attack, len);
    os.connect(g).connect(master);
    os.start(at);
    os.stop(at + len + 0.05);
  };
  const kick = (at: number, peak = 0.9) => {
    const os = ctx.createOscillator();
    const g = ctx.createGain();
    os.frequency.setValueAtTime(130, at);
    os.frequency.exponentialRampToValueAtTime(42, at + 0.14);
    env(g, at, peak, 0.004, 0.22);
    os.connect(g).connect(master);
    os.start(at);
    os.stop(at + 0.25);
  };
  const hiss = (at: number, len: number, peak: number, freq: number, type: BiquadFilterType) => {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    const g = ctx.createGain();
    env(g, at, peak, 0.002, len);
    src.connect(f).connect(g).connect(master);
    src.start(at);
    src.stop(at + len + 0.02);
  };
  const snare = (at: number) => hiss(at, 0.16, 0.35, 1800, "bandpass");
  const hat = (at: number, peak = 0.08) => hiss(at, 0.04, peak, 7000, "highpass");

  // Count-in: clicks on each beat over the first chord.
  for (let b = 0; b < s.meter; b++) hat(t0 + b * beat, b === 0 ? 0.2 : 0.12);

  order.forEach((li, n) => {
    const line = s.lines[li]!;
    const start = t0 + lead + n * lineSec;
    for (let b = 0; b < 2; b++) {
      const at = start + b * bar;
      const ch = chordNotes(line.chords[b]!);
      if (s.genre === "folk") {
        tone(ch[0]! - 12, at, beat * 0.9, "sine", 0.32);
        for (const k of [1, 2]) for (const m of ch) tone(m, at + k * beat, beat * 0.55, "triangle", 0.07);
      } else {
        for (const m of ch) tone(m, at, bar * 0.95, "triangle", s.genre === "rap" ? 0.035 : 0.05, 0.08);
        for (let k = 0; k < s.meter; k++) {
          if (k % 2 === 0) tone(ch[0]! - 12, at + k * beat, beat * 0.8, "sine", 0.3);
          if (k % 2 === 0) kick(at + k * beat, s.genre === "rap" ? 1 : 0.7);
          else snare(at + k * beat);
          hat(at + k * beat);
          hat(at + (k + 0.5) * beat, 0.05);
        }
        if (s.genre === "rap") kick(at + 2.5 * beat, 0.7);
      }
    }
    if (o.guide !== false && line.mel) {
      let at = start;
      for (const p of line.mel.trim().split(/\s+/)) {
        const [m, d] = p.split(":").map(Number) as [number, number];
        if (m > 0) tone(m, at, d * beat * 0.9, "sine", 0.12, 0.02);
        at += d * beat;
      }
    }
  });

  let stopped = false;
  let finish: () => void = () => {};
  const done = new Promise<void>((r) => (finish = r));
  const end = setTimeout(() => stop(), (total + 0.3) * 1000);
  function stop() {
    if (stopped) return;
    stopped = true;
    clearTimeout(end);
    void ctx.close().catch(() => {});
    finish();
  }
  return {
    now: () => ctx.currentTime - t0 - lead,
    at: (t) => (t < 0 ? -1 : Math.min(order.length - 1, Math.floor(t / lineSec))),
    order,
    lineSec,
    lead,
    total,
    setVolume: (v) => master.gain.setTargetAtTime(v, ctx.currentTime, 0.05),
    levels: (n) => {
      if (stopped) return Array(n).fill(0);
      an.getByteFrequencyData(bins);
      const use = Math.floor(bins.length * 0.75);
      return Array.from({ length: n }, (_, k) => {
        const a = Math.floor((k * use) / n);
        const b = Math.max(a + 1, Math.floor(((k + 1) * use) / n));
        let m = 0;
        for (let i = a; i < b; i++) m = Math.max(m, bins[i]!);
        return m / 255;
      });
    },
    stop,
    done,
  };
}
