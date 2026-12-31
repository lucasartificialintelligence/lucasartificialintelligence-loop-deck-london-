"use client";
/**
 * The sound engine, in the browser: the three voices (a recorded stem when there is one, the device's own voices when
 * there isn't), the chime that opens the speaking window, the beat for rhythm drills, and the background beds that train
 * the ear for real London noise. Every bed is made here from filtered noise: no recordings of anyone, nothing to license.
 */
import type { Flavour, Lang, Voice } from "./types";
import { visemesOf, wordAt, type Viseme } from "./visemes";

/*
 * One audio context for the whole visit, never torn down: the chime, the beat, the bed and the mic all share it. iOS
 * suspends it ("interrupted") for a call, a notification or the lock screen; it is resumed when the page comes back.
 */
let ctx: AudioContext | null = null;

/** Volumes the learner sets: voices, and the chime and beat (the bed has its own). */
const vol = { voice: 1, fx: 1, haptics: false };
export function setVolumes(v: { voice?: number; fx?: number; haptics?: boolean }): void {
  Object.assign(vol, v);
}

/** Told about every audio element the app makes, so the mic can quieten them while it listens. */
const mediaMade = new Set<(m: HTMLMediaElement) => void>();
export function onMediaMade(f: (m: HTMLMediaElement) => void): void {
  mediaMade.add(f);
}

/** Told when iOS interrupts the audio (a call, Siri) and when it comes back. */
const interruptListeners = new Set<(on: boolean) => void>();
export function onInterrupt(f: (on: boolean) => void): () => void {
  interruptListeners.add(f);
  return () => interruptListeners.delete(f);
}
/** The audio engine if it exists, without starting one (the mic quietens it while it listens). */
export function currentCtx(): AudioContext | null {
  return ctx;
}
export function audioCtx(): AudioContext {
  if (!ctx) {
    ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const wake = () => {
      if (ctx && ctx.state !== "running" && ctx.state !== "closed") void ctx.resume().catch(() => {});
    };
    ctx.addEventListener("statechange", () => {
      // iOS reports "interrupted" for a phone call: the player pauses cleanly, then welcomes the learner back.
      const st = ctx!.state as string;
      if (st === "interrupted") interruptListeners.forEach((f) => f(true));
      else if (st === "running") interruptListeners.forEach((f) => f(false));
      wake();
    });
    document.addEventListener("visibilitychange", () => document.visibilityState === "visible" && wake());
  }
  if (ctx.state !== "running") void ctx.resume().catch(() => {});
  return ctx;
}

/** Waits, unless the lesson is paused or skipped. */
export function wait(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((res, rej) => {
    if (signal.aborted) return rej(new DOMException("stopped", "AbortError"));
    const t = setTimeout(res, ms);
    signal.addEventListener("abort", () => (clearTimeout(t), rej(new DOMException("stopped", "AbortError"))), { once: true });
  });
}

/** Country accents (31 Dec), separate from the lesson flavours so lessons are unchanged. */
export type Country = "mx" | "co" | "paisa" | "do" | "pe" | "cr" | "ar" | "cl" | "ve" | "cu" | "pr" | "uy" | "ec" | "gt" | "bo";
type Accent = Flavour | Country;

export const ES_LANG: Record<Accent, string[]> = {
  neutral: ["es-419", "es-MX", "es-US", "es-CO", "es"],
  rioplatense: ["es-AR", "es-UY", "es-419", "es"],
  andean: ["es-CO", "es-PE", "es-EC", "es-419", "es"],
  caribbean: ["es-VE", "es-DO", "es-PR", "es-CU", "es-419", "es"],
  spain: ["es-ES", "es"],
  // Country packs (31 Dec): that country's own voice first, then the nearest region, then any Latin American voice.
  mx: ["es-MX", "es-US", "es-419", "es"],
  co: ["es-CO", "es-419", "es"],
  // No phone offers a Paisa (Medellín) voice: a Colombian one is the nearest, and the pack says so.
  paisa: ["es-CO", "es-419", "es"],
  do: ["es-DO", "es-PR", "es-CU", "es-419", "es"],
  pe: ["es-PE", "es-EC", "es-419", "es"],
  cr: ["es-CR", "es-419", "es"],
  ar: ["es-AR", "es-UY", "es-419", "es"],
  cl: ["es-CL", "es-419", "es"],
  ve: ["es-VE", "es-CO", "es-419", "es"],
  cu: ["es-CU", "es-DO", "es-PR", "es-419", "es"],
  pr: ["es-PR", "es-DO", "es-CU", "es-419", "es"],
  uy: ["es-UY", "es-AR", "es-419", "es"],
  ec: ["es-EC", "es-PE", "es-CO", "es-419", "es"],
  gt: ["es-GT", "es-MX", "es-419", "es"],
  bo: ["es-BO", "es-PE", "es-419", "es"],
};

/** Whether this device has a voice from the country itself (not just the region), for the honest note in each pack. */
export function hasCountryVoice(tag: string): boolean {
  const all = typeof speechSynthesis !== "undefined" ? speechSynthesis.getVoices() : [];
  return all.some((x) => x.lang.toLowerCase().replace("_", "-").startsWith(tag.toLowerCase()));
}

const CLEAR_ES = /M[oó]nica|Marisol|Paulina|Jorge|Juan|Luc[ií]a|Elvira|Helena|Laura|Google espa[nñ]ol|Microsoft.*(Elvira|Alvaro|Helena|Laura|Pablo)|Siri/i;
const CLEAR_EN = /Daniel|Serena|Kate|Oliver|Arthur|Martha|Stephanie|Jamie|Google UK English|Microsoft.*(Libby|Ryan|Sonia|Thomas|Maisie|George|Hazel|Susan)/i;
const NOVELTY = /Eddy|\bFlo\b|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|Good News|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Wobble|Jester|Organ|Superstar|Trinoids|Whisper|Zarvox|Albert|Fred|Junior|Kathy|Ralph/i;

/** The device's voices, picked once: en-GB for the English voices (different ones for the Guide, Ana and Diego). */
/** The learner's own choice of voice for a language (the model voice), kept on the phone. */
export function setPreferredVoice(lang: Lang | `${Lang}.guide`, name: string | null): void {
  try {
    if (name) localStorage.setItem(`loopdeck.voice.${lang}`, name);
    else localStorage.removeItem(`loopdeck.voice.${lang}`);
  } catch {
    /* private mode */
  }
}
export function preferredVoice(lang: Lang | `${Lang}.guide`): string | null {
  try {
    return localStorage.getItem(`loopdeck.voice.${lang}`);
  } catch {
    return null;
  }
}
/** The natural-sounding voices first: the "Premium", "Enhanced", Siri and neural ones a device may have installed. */
const NATURAL = /Premium|Enhanced|Siri|Natural|Neural|Online/i;

/** Voices we know to be a woman's or a man's, by name, so two people in a scene don't sound alike (20 Dec). */
const FEMALE = /M[oó]nica|Marisol|Paulina|Luc[ií]a|Elvira|Helena|Laura|Francisca|Angélica|Angelica|Soledad|Isabela|Carmen|Ximena|Dalia|Elena|Serena|Kate|Martha|Stephanie|Fiona|Moira|Tessa|Karen|Samantha|Libby|Sonia|Maisie|Hazel|Susan|female|mujer/i;
const MALE = /Jorge|Juan|Diego|Carlos|Pablo|[AÁ]lvaro|Ra[uú]l|Enrique|Gonzalo|Daniel|Oliver|Arthur|Jamie|Rishi|Aaron|Ryan|Thomas|George|male|hombre/i;
const genderOf = (v: SpeechSynthesisVoice) => (FEMALE.test(v.name) && !/\bmale\b/i.test(v.name) ? "f" : MALE.test(v.name) ? "m" : null);
/** Two different people get two different voices: b takes a voice of the other sex from a's when the names say so. */
function castFrom(pool: SpeechSynthesisVoice[], slot: number): SpeechSynthesisVoice | null {
  if (!pool.length) return null;
  if (slot === 0 || pool.length === 1) return pool[0]!;
  const first = pool[0]!;
  const g = genderOf(first);
  const rest = pool.slice(1);
  const other = g ? rest.filter((v) => genderOf(v) && genderOf(v) !== g) : [];
  const same = rest.filter((v) => !other.includes(v));
  const order = [...other, ...same];
  return order[(slot - 1) % order.length] ?? first;
}

/**
 * 21 Dec (the owner: "I don't want to hear the man's voice… if it's a woman character"): a speaker who is a woman or a
 * man gets a voice of that sex: one named as such first, then one we can't tell, never one named as the other.
 */
function ofSex(pool: SpeechSynthesisVoice[], sex: "f" | "m"): SpeechSynthesisVoice | null {
  return pool.find((v) => genderOf(v) === sex) ?? pool.find((v) => genderOf(v) === null) ?? null;
}

export function pickVoice(lang: Lang, who: Voice, flavour: Accent, sex?: "f" | "m"): SpeechSynthesisVoice | null {
  const all = typeof speechSynthesis !== "undefined" ? speechSynthesis.getVoices() : [];
  // The learner's own choices, when made: the model voice for each language, and the guide's voice. A chosen Spanish
  // voice is the main speaker's only (20 Dec: before, it went to every character, so they all sounded the same).
  const own = who === "guide" ? preferredVoice(`${lang}.guide`) ?? (lang === "es" ? preferredVoice(lang) : null) : who === "a" ? preferredVoice(lang) : null;
  if (own) {
    const v = all.find((x) => x.name === own);
    if (v && !(sex && genderOf(v) && genderOf(v) !== sex)) return v;
  }
  if (lang === "es") {
    // Clear, full voices first (the owner, 17 Dec: "I can hardly hear the Spanish woman"): the natural ones, then the
    // well-known clear ones by name, never the novelty voices some computers list first (Eddy, Grandma, Rocko…).
    // 20 Dec (the owner: "it's only one voice for every character"): every character used to get this same first
    // voice. Now the accent's voices come first, then any other Spanish voice, and each speaker is cast a different one.
    const rank = (x: SpeechSynthesisVoice) => (NATURAL.test(x.name) ? 0 : CLEAR_ES.test(x.name) ? 1 : 2);
    const seen = new Set<SpeechSynthesisVoice>();
    const pool: SpeechSynthesisVoice[] = [];
    for (const tag of [...ES_LANG[flavour], "es"]) {
      const here = all.filter((x) => !seen.has(x) && !NOVELTY.test(x.name) && x.lang.toLowerCase().replace("_", "-").startsWith(tag.toLowerCase()));
      here.sort((a, b) => rank(a) - rank(b)).forEach((x) => (seen.add(x), pool.push(x)));
    }
    if (sex) {
      const v = ofSex(pool, sex) ?? ofSex(all.filter((x) => /^es/i.test(x.lang) && !NOVELTY.test(x.name)), sex);
      if (v) return v;
    }
    return castFrom(pool, who === "a" || who === "guide" ? 0 : who === "b" ? 1 : 2);
  }
  // British voices, natural ones first, never the novelty voices (the owner, 17 Dec: the man "sounds so electronic…
  // so uninviting": some computers list Eddy, Rocko or Grandpa first, and the guide was getting one of them).
  const gb = all.filter((x) => /^en[-_]GB/i.test(x.lang) && !NOVELTY.test(x.name));
  const pool0 = gb.length ? gb : all.filter((x) => /^en/i.test(x.lang) && !NOVELTY.test(x.name));
  // Natural first; then the clear named voices; Google's UK male (very robotic, the owner, 17 Dec: "they sound very
  // computerised, especially the man") last of all.
  const rank = (x: SpeechSynthesisVoice) => (NATURAL.test(x.name) ? 0 : /Google UK English Male/i.test(x.name) ? 4 : /Google/i.test(x.name) ? 2 : CLEAR_EN.test(x.name) ? 1 : 3);
  const pool = [...pool0].sort((a, b) => rank(a) - rank(b));
  if (sex) {
    // A British voice of the right sex if there is one; otherwise any English one of that sex (many Macs have only a
    // British man, Daniel, but an American woman, Samantha), before falling back to one we can't tell.
    const anyEn = all.filter((x) => /^en/i.test(x.lang) && !NOVELTY.test(x.name)).sort((a, b) => rank(a) - rank(b));
    const v = pool.find((x) => genderOf(x) === sex) ?? anyEn.find((x) => genderOf(x) === sex) ?? ofSex(pool, sex);
    if (v) return v;
  }
  // The guide keeps the best voice; the speakers are cast after it, a and b of different sexes where the names say.
  if (who === "guide") return pool[0] ?? null;
  const cast = pool.length > 2 ? pool.slice(1) : pool;
  return castFrom(cast, who === "a" ? 0 : who === "b" ? 1 : 2);
}

/*
 * The voice signal for the coach's face: 0 (silent) to 1 (a word landing). The device's voice reports each word as it
 * starts, so the mouth moves with the words; a recorded line moves it in a steady talking rhythm (reading the
 * recording's real loudness would need it played through the audio graph, which cross-site recordings don't allow).
 */
type VoiceListener = (level: number, who: Voice | null, shapes?: Viseme[]) => void;
const voiceListeners = new Set<VoiceListener>();
export function onVoice(f: VoiceListener): () => void {
  voiceListeners.add(f);
  return () => voiceListeners.delete(f);
}
const emitVoice = (level: number, who: Voice | null, shapes?: Viseme[]) => voiceListeners.forEach((f) => f(level, who, shapes));

/** The learner's mic level while it's open, for the face to react to (it nods when you start). */
type MicListener = (level: number) => void;
const micListeners = new Set<MicListener>();
export function onMic(f: MicListener): () => void {
  micListeners.add(f);
  return () => micListeners.delete(f);
}
export const emitMic = (level: number) => micListeners.forEach((f) => f(level));

/** How much slower than the device's normal speed every spoken line is (see speak). */
export const CALM = 0.85;

/** Speak a line with the device's voice. Resolves when it has finished. */
export function speak(text: string, o: { lang: Lang; voice: Voice; flavour: Accent; rate: number; signal: AbortSignal; sex?: "f" | "m"; onWord?: (charIndex: number) => void; onStart?: () => void }): Promise<void> {
  return new Promise((res, rej) => {
    if (typeof speechSynthesis === "undefined") return res();
    const u = new SpeechSynthesisUtterance(text);
    const v = pickVoice(o.lang, o.voice, o.flavour, o.sex);
    if (v) u.voice = v;
    u.lang = v?.lang || (o.lang === "es" ? "es-419" : "en-GB");
    // Calmer for learners (the owner, 17 Dec: "the voices are way too fast"): a device voice's normal speed is quick for
    // someone learning, so every line is 15% slower than the speed chosen. Recorded stems keep their own pace.
    u.rate = Math.max(0.5, o.rate * CALM * (o.voice === "b" ? 0.95 : 1));
    u.volume = vol.voice;
    // Every voice at its natural pitch: shifted up or down, device voices sound thin and robotic (17 Dec: "they sound
    // very computerised, especially the man"). The speakers are told apart by picking different voices instead.
    u.pitch = 1;
    u.onstart = () => (emitVoice(0.7, o.voice), o.onStart?.());
    u.onboundary = (e) => (emitVoice(1, o.voice, visemesOf(wordAt(text, e.charIndex))), e.name !== "sentence" && o.onWord?.(e.charIndex));
    u.onend = () => (emitVoice(0, null), res());
    u.onerror = () => (emitVoice(0, null), res());
    o.signal.addEventListener("abort", () => (speechSynthesis.cancel(), emitVoice(0, null), rej(new DOMException("stopped", "AbortError"))), { once: true });
    speechSynthesis.speak(u);
  });
}

/** Play a recorded stem at the chosen speed. */
export function playStem(url: string, o: { rate: number; signal: AbortSignal; who?: Voice }): Promise<void> {
  return new Promise((res, rej) => {
    const a = new Audio(url);
    mediaMade.forEach((f) => f(a));
    a.playbackRate = o.rate;
    a.preservesPitch = true;
    a.volume = vol.voice;
    let k = 0;
    const flap = setInterval(() => emitVoice(k++ % 3 === 2 ? 0.25 : 0.6 + Math.random() * 0.4, o.who ?? null), 110);
    const stop = () => (clearInterval(flap), emitVoice(0, null));
    a.onended = () => (stop(), res());
    a.onerror = () => (stop(), res());
    o.signal.addEventListener("abort", () => (a.pause(), stop(), rej(new DOMException("stopped", "AbortError"))), { once: true });
    void a.play().catch(() => (stop(), res()));
  });
}

/** Two soft notes: the mic is open, your turn. */
export function chime(): void {
  const c = audioCtx();
  [880, 1320].forEach((f, i) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.frequency.value = f;
    o.type = "sine";
    const t = c.currentTime + i * 0.12;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.18 * vol.fx, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
    o.connect(g).connect(c.destination);
    o.start(t);
    o.stop(t + 0.4);
  });
}

/** A phone ringing twice, softly (the 1-minute call, 18 Dec). Made here from two tones: nothing recorded or licensed. */
export function ring(): void {
  const c = audioCtx();
  for (const start of [0, 0.55])
    for (const f of [440, 480]) {
      const o = c.createOscillator();
      const g = c.createGain();
      o.frequency.value = f;
      o.type = "sine";
      const t = c.currentTime + start;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.06 * vol.fx, t + 0.03);
      g.gain.setValueAtTime(0.06 * vol.fx, t + 0.35);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
      o.connect(g).connect(c.destination);
      o.start(t);
      o.stop(t + 0.45);
    }
}

/** The soft click of a call ending. */
export function hangUpClick(): void {
  const c = audioCtx();
  const o = c.createOscillator();
  const g = c.createGain();
  o.frequency.value = 220;
  o.type = "square";
  const t = c.currentTime;
  g.gain.setValueAtTime(0.05 * vol.fx, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + 0.1);
}

/** The "got it" sound for a clean answer: one soft, warm bell, different from the mic chime. No words. */
export function ding(): void {
  const c = audioCtx();
  [659.25, 987.77].forEach((f, i) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.frequency.value = f;
    o.type = "triangle";
    const t = c.currentTime + i * 0.07;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.12 * vol.fx, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
    o.connect(g).connect(c.destination);
    o.start(t);
    o.stop(t + 0.55);
  });
}

/**
 * A soft rim-click on every beat, louder on the stressed ones: the groove the stressed syllables land on. `onTimes` gets
 * when each beat will be heard, on the performance.now() clock (output latency included), for the beat-grid scorer.
 */
export function beat(o: { bpm: number; beats: number; strong: number[]; signal: AbortSignal; onTimes?: (ms: number[]) => void }): Promise<void> {
  const c = audioCtx();
  const step = 60 / o.bpm;
  const t0 = c.currentTime + 0.1;
  const lat = ((c as AudioContext & { outputLatency?: number }).outputLatency || c.baseLatency || 0) * 1000;
  const perf0 = performance.now() + (t0 - c.currentTime) * 1000 + lat;
  o.onTimes?.(Array.from({ length: o.beats }, (_, k) => perf0 + k * step * 1000));
  for (let k = 0; k < o.beats; k++) {
    const t = t0 + k * step;
    const n = c.createBufferSource();
    const buf = c.createBuffer(1, Math.floor(c.sampleRate * 0.05), c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (c.sampleRate * 0.008));
    n.buffer = buf;
    const f = c.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = o.strong.includes(k % 4) ? 1800 : 3200;
    const g = c.createGain();
    g.gain.value = (o.strong.includes(k % 4) ? 0.5 : 0.18) * vol.fx;
    // A short buzz on the strong beats when the phone is in hand.
    if (vol.haptics && o.strong.includes(k % 4) && typeof navigator !== "undefined" && navigator.vibrate) setTimeout(() => navigator.vibrate?.(40), (t - c.currentTime) * 1000);
    n.connect(f).connect(g).connect(c.destination);
    n.start(t);
  }
  return wait(o.beats * step * 1000 + 150, o.signal);
}

export type Bed = "studio" | "cafe" | "tube";
let bed: { stop: () => void; gain: GainNode; level: number } | null = null;

/** While the mic is open, the bed drops to a quarter (gently, without stopping it), then comes back. */
export function duckBed(down: boolean): void {
  if (!bed || !ctx) return;
  const t = ctx.currentTime;
  bed.gain.gain.cancelScheduledValues(t);
  bed.gain.gain.setTargetAtTime(down ? bed.level * 0.25 : bed.level, t, 0.15);
}

/** The background: none, a café murmur, or a Tube platform rumble. Made from filtered noise with a slow swell. */
export function setBed(kind: Bed, level = 0.12): void {
  bed?.stop();
  bed = null;
  if (kind === "studio") return;
  const c = audioCtx();
  const len = c.sampleRate * 4;
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    // Brown noise: each sample a small step from the last.
    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    d[i] = last * 3.5;
  }
  const src = c.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  const f = c.createBiquadFilter();
  f.type = kind === "cafe" ? "bandpass" : "lowpass";
  f.frequency.value = kind === "cafe" ? 700 : 220;
  f.Q.value = kind === "cafe" ? 0.7 : 0.5;
  const g = c.createGain();
  g.gain.value = level;
  // A slow swell: voices rising and falling in a café, a train arriving on a platform.
  const lfo = c.createOscillator();
  const lg = c.createGain();
  lfo.frequency.value = kind === "cafe" ? 0.35 : 0.06;
  lg.gain.value = level * 0.6;
  lfo.connect(lg).connect(g.gain);
  // A separate gain for ducking, after the swell, so lowering it never fights the slow swell.
  const duck = c.createGain();
  duck.gain.value = 1;
  src.connect(f).connect(g).connect(duck).connect(c.destination);
  src.start();
  lfo.start();
  bed = { stop: () => (src.stop(), lfo.stop()), gain: duck, level: 1 };
}

/** The loudness envelope of a recorded stem, for comparing the learner's rhythm with it. */
export async function envelopeOfUrl(url: string): Promise<{ samples: Float32Array; rate: number } | null> {
  try {
    const buf = await (await fetch(url)).arrayBuffer();
    const audio = await audioCtx().decodeAudioData(buf);
    return { samples: audio.getChannelData(0), rate: audio.sampleRate };
  } catch {
    return null;
  }
}

/*
 * Scene sounds, made here from noise and tones (no recordings, nothing to license), kept quiet and short: the steam of an
 * espresso machine, train doors, rain on a window, a pub's murmur and a glass, a shop-door bell. They anchor the English
 * to a place.
 */
function noiseBuffer(c: AudioContext, seconds: number): AudioBuffer {
  const b = c.createBuffer(1, Math.floor(c.sampleRate * seconds), c.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return b;
}
function tone(c: AudioContext, f: number, at: number, dur: number, peak: number, type: OscillatorType = "sine") {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.value = f;
  g.gain.setValueAtTime(0, at);
  g.gain.linearRampToValueAtTime(peak, at + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0005, at + dur);
  o.connect(g).connect(c.destination);
  o.start(at);
  o.stop(at + dur + 0.05);
}
function hiss(c: AudioContext, at: number, dur: number, o: { type: BiquadFilterType; f: number; q?: number; peak: number; attack?: number }) {
  const n = c.createBufferSource();
  n.buffer = noiseBuffer(c, dur);
  const f = c.createBiquadFilter();
  f.type = o.type;
  f.frequency.value = o.f;
  f.Q.value = o.q ?? 0.7;
  const g = c.createGain();
  g.gain.setValueAtTime(0, at);
  g.gain.linearRampToValueAtTime(o.peak, at + (o.attack ?? 0.15));
  g.gain.setValueAtTime(o.peak, at + dur * 0.7);
  g.gain.linearRampToValueAtTime(0, at + dur);
  n.connect(f).connect(g).connect(c.destination);
  n.start(at);
}

export function sfx(sound: "espresso" | "doors" | "rain" | "pub" | "bell", signal: AbortSignal): Promise<void> {
  const c = audioCtx();
  const t = c.currentTime + 0.05;
  let dur = 2;
  if (sound === "espresso") {
    hiss(c, t, 1.8, { type: "highpass", f: 3500, peak: 0.09, attack: 0.3 });
    for (let k = 0; k < 6; k++) hiss(c, t + 0.2 + k * 0.22, 0.12, { type: "lowpass", f: 500, peak: 0.12, attack: 0.02 });
    dur = 2.1;
  } else if (sound === "doors") {
    tone(c, 659, t, 0.5, 0.12);
    tone(c, 523, t + 0.45, 0.7, 0.12);
    hiss(c, t + 1.3, 0.9, { type: "bandpass", f: 1800, q: 0.5, peak: 0.08, attack: 0.05 });
    dur = 2.3;
  } else if (sound === "rain") {
    hiss(c, t, 3, { type: "bandpass", f: 2500, q: 0.4, peak: 0.06, attack: 0.6 });
    for (let k = 0; k < 40; k++) tone(c, 3000 + Math.random() * 3000, t + Math.random() * 2.8, 0.03, 0.02 + Math.random() * 0.03);
    dur = 3;
  } else if (sound === "pub") {
    hiss(c, t, 2.5, { type: "bandpass", f: 420, q: 0.6, peak: 0.1, attack: 0.5 });
    tone(c, 2637, t + 1.1, 0.6, 0.06);
    tone(c, 3951, t + 1.1, 0.4, 0.04);
    dur = 2.5;
  } else {
    tone(c, 1760, t, 1.2, 0.08);
    tone(c, 2637, t + 0.02, 0.9, 0.05);
    dur = 1.3;
  }
  return wait(dur * 1000, signal);
}

/**
 * Wake the device's voice before the lesson starts (18 Dec, the owner on a Mac: "once you start… the thing starts
 * spinning, and it takes a while… then activate"). Safari loads a voice the first time it is used, which can freeze the
 * page for a few seconds. Loading the voice list and saying one silent word while the page sits idle moves that wait to
 * before the learner presses Start. Silent (volume 0), once per page.
 */
let warmed = false;
export function warmVoice(lang: Lang, voice: Voice = "a", flavour: Flavour = "spain"): void {
  if (warmed || typeof speechSynthesis === "undefined") return;
  warmed = true;
  const go = () => {
    try {
      speechSynthesis.getVoices();
      const u = new SpeechSynthesisUtterance(".");
      const v = pickVoice(lang, voice, flavour);
      if (v) u.voice = v;
      u.lang = v?.lang || (lang === "es" ? "es-ES" : "en-GB");
      u.volume = 0;
      u.rate = 2;
      speechSynthesis.speak(u);
    } catch {
      /* nothing to warm */
    }
  };
  const idle = (globalThis as { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => void }).requestIdleCallback;
  if (idle) idle(go, { timeout: 1500 });
  else setTimeout(go, 600);
}

/**
 * A voice from the other place (26–27 Dec, "Same thing, other places"): Latin American Spanish or American English,
 * from the device's own voices, a woman's first. null when the device has none, and the page says so honestly.
 */
export function otherPlaceVoice(lang: Lang): SpeechSynthesisVoice | null {
  const all = typeof speechSynthesis !== "undefined" ? speechSynthesis.getVoices() : [];
  const tags = lang === "es" ? ["es-419", "es-MX", "es-US", "es-CO", "es-AR", "es-CL", "es-PE", "es-VE"] : ["en-US"];
  const pool = all.filter((v) => !NOVELTY.test(v.name) && tags.some((t) => v.lang.toLowerCase().replace("_", "-").startsWith(t.toLowerCase())));
  return pool.find((v) => genderOf(v) === "f") ?? pool.find((v) => genderOf(v) !== "m") ?? pool[0] ?? null;
}

/** Say a word with the other place's voice if the device has one, else the course's own woman's voice. */
export function speakOther(text: string, lang: Lang, rate: number, signal: AbortSignal): Promise<void> {
  const v = otherPlaceVoice(lang);
  if (!v) return speak(text, { lang, voice: "a", flavour: "spain", rate, signal, sex: "f" });
  return new Promise((res) => {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.voice = v;
    u.lang = v.lang;
    u.rate = rate;
    u.onend = u.onerror = () => res();
    signal.addEventListener("abort", () => (speechSynthesis.cancel(), res()), { once: true });
    speechSynthesis.speak(u);
  });
}
