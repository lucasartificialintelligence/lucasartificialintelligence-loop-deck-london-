"use client";
import { addWords } from "./spoken";
/**
 * Listening to the learner, on the device: the microphone's loudness 50 times a second (for pace, pauses and rhythm) and,
 * where the browser has it, its speech recognition in British English (for the words). Nothing is recorded or sent:
 * when the window closes, only the numbers and the recognised text are kept. A browser without speech recognition
 * (Firefox) still gets pace and rhythm, and is told the words can't be checked there.
 */
import { audioCtx, currentCtx, emitMic, onMediaMade } from "./audio";
import { pitchOf } from "./pitch";

type Alt = { transcript: string; confidence?: number };
type Rec = { onspeechstart?: (() => void) | null; lang: string; interimResults: boolean; continuous: boolean; maxAlternatives: number; start(): void; stop(): void; onresult: ((e: { results: ArrayLike<ArrayLike<Alt>> }) => void) | null; onend: (() => void) | null; onerror: ((e: { error?: string }) => void) | null };

export const canRecognise = () => typeof window !== "undefined" && !!((window as unknown as { SpeechRecognition?: unknown }).SpeechRecognition || (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition);

export type Heard = {
  text: string;
  ms: number;
  samples: Float32Array;
  rate: number;
  recognised: boolean;
  blob: Blob | null;
  pitch: number[];
  /** Loudness 50 times a second from the moment the window opened (performance.now() = startedAt), for beat timing. */
  levels: number[];
  startedAt: number;
  /** How many of those frames had a voice in them: almost none means the learner said nothing. */
  voiced: number;
  /** Android only: how long the speech itself lasted (from the recogniser's speech start to its result), in ms. */
  speechMs?: number;
  /** When the voice first came in, in ms after the window opened (null: never). */
  firstVoiceMs: number | null;
  /** How often the signal crosses zero in each frame (0–1), beside `levels`: hissy sounds (s, sh, f) are high, vowels low. */
  zcr: number[];
  /** Up to five readings of what was said (the recogniser's alternatives), best first; scoring takes the closest. */
  alts: string[];
  /** How sure the recogniser was of the first reading (0–1), when it says. */
  confidence: number | null;
  /** The recogniser's error, if any ("no-speech", "not-allowed", "audio-capture", "network"…), for help and diagnosis. */
  error: string | null;
};

/*
 * One mic stream for the whole lesson. Opening and closing the mic on every prompt makes iOS switch its audio session
 * back and forth, which drops the volume, moves the sound to the earpiece, or loses Bluetooth earphones and the
 * lock-screen controls after the first answer. Kept open while the lesson plays; released on pause and at the end.
 */
let mic: MediaStream | null = null;
async function micStream(): Promise<MediaStream> {
  if (mic && mic.getAudioTracks().some((t) => t.readyState === "live")) return mic;
  mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  return mic;
}
/**
 * Ask for the microphone up front, on the Start tap (18 Dec, the owner: "when you first log in it says it can't hear
 * you"). The first time, the browser's permission question used to pop up on the first answer and eat it. Opens the mic
 * for a moment and closes it again: nothing is heard or kept. Safe to call twice; failures are silent (the answer
 * screen explains them).
 */
export async function primeMic(): Promise<void> {
  try {
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) return;
    const s = await navigator.mediaDevices.getUserMedia({ audio: true });
    for (const tr of s.getTracks()) tr.stop();
  } catch {
    /* the answer screen says why */
  }
}

export function releaseMic(): void {
  mic?.getTracks().forEach((t) => t.stop());
  mic = null;
}

/** Tell iOS (Safari 16.4+) this is a play-and-record app while a lesson runs, and plain playback otherwise. */
export function audioSession(kind: "play-and-record" | "playback"): void {
  const n = navigator as unknown as { audioSession?: { type: string } };
  try {
    if (n.audioSession) n.audioSession.type = kind;
  } catch {
    /* older browsers: nothing to set */
  }
}

/**
 * Open the mic for up to `ms`. It stops early after 1.2 s of silence once something has been said (unless `hold`), or
 * at once when `done` fires (the earphone "I'm ready" button).
 */
/**
 * Android (the owner, 17 Dec: "it's not working on the mobiles… it keeps saying I don't understand"). On Android Chrome
 * the speech recogniser and our own open mic stream fight over the one microphone, and the recogniser loses: it hears
 * nothing. So on Android the recogniser gets the mic to itself: no loudness meter, no recording, no rhythm reading,
 * just the words, which is what scoring needs. iPhone and computers keep everything as before.
 */
const WORDS_ONLY = "loopdeck.wordsOnly";
const MISSES = "loopdeck.wordsMisses";
const store = (): Storage | null => {
  try {
    return typeof localStorage !== "undefined" ? localStorage : null;
  } catch {
    return null;
  }
};
/** A phone or tablet: Android, iPhone, iPad (an iPad reports itself as a Mac with a touch screen). */
export const isMobile = (): boolean => {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  return /Android|iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && (navigator.maxTouchPoints || 0) > 1);
};
/**
 * Words-only listening (the recogniser alone, no meter or recording alongside it): on every phone and tablet, and on any
 * computer that has shown the two clash (the owner, 17 Dec: "complaints coming from all over the world. It's the same
 * thing"). Phones handle two users of the one microphone badly: Android's recogniser hears nothing, iPhone's reports
 * "audio-capture". Words are what scoring needs; the rhythm reading is the price.
 */
/** Safari on a Mac: its dictation-based recogniser misheard badly with our meter on the mic ("Delete character"). */
const macSafari = (): boolean => typeof navigator !== "undefined" && /Safari\//.test(navigator.userAgent || "") && !/Chrome\/|Chromium|Edg\/|Firefox\//.test(navigator.userAgent || "");
/** The mic test (19 Dec) switches this device to words-only listening when the other way heard nothing, or back. */
export function setWordsOnly(on: boolean): void {
  const st = store();
  if (!st) return;
  if (on) st.setItem(WORDS_ONLY, "1");
  else (st.removeItem(WORDS_ONLY), st.removeItem(MISSES));
}
/** Phones and Mac Safari always listen words-only; elsewhere it's a choice the test (or two misses in a row) made. */
export const wordsOnlyByDefault = (): boolean => typeof navigator !== "undefined" && (isMobile() || macSafari());
export const speechOnly = (): boolean => typeof navigator !== "undefined" && canRecognise() && (isMobile() || macSafari() || store()?.getItem(WORDS_ONLY) === "1");

/** Opened inside another app (WhatsApp, Instagram, Facebook, TikTok…): their built-in browsers can't recognise speech. */
export const inAppBrowser = (): boolean => typeof navigator !== "undefined" && /FBAN|FBAV|FB_IAB|Instagram|WhatsApp|TikTok|musical_ly|Snapchat|Line\/|LinkedInApp|GSA\/|\bwv\)/i.test(navigator.userAgent || "");
/**
 * Self-healing (the owner, 17 Dec: "the microphone is not picking up the sound of customers… it is imperative").
 * On any phone, if the meter hears a voice but the recogniser returns no words twice in a row, this phone switches to
 * words-only listening for good (the recogniser alone, as on Android). Words found resets the count.
 */
function noteWordsResult(voice: boolean, words: boolean): void {
  const s = store();
  if (!s) return;
  if (words) return void s.removeItem(MISSES);
  if (!voice) return;
  const n = Number(s.getItem(MISSES) || "0") + 1;
  s.setItem(MISSES, String(n));
  if (n >= 2) s.setItem(WORDS_ONLY, "1");
}

/**
 * Everything the app plays goes quiet while the recogniser listens, and comes back after. On Android the recogniser
 * needs the audio to itself: our looping silence track (for the lock screen), the café bed and the chime's audio
 * engine all hold the phone's audio, and with them running it often hears nothing. A short wait first lets the
 * "your turn" chime finish.
 */
async function quietForMic(): Promise<() => void> {
  if (typeof document === "undefined" || typeof document.querySelectorAll !== "function") return () => {};
  // Echo guard (18 Dec): never open the mic while the device voice is still speaking, then let the speakers' tail die
  // away. Without earphones (a laptop), the mic otherwise hears the app's own voice.
  const t0 = Date.now();
  while (typeof speechSynthesis !== "undefined" && speechSynthesis.speaking && Date.now() - t0 < 6000) await new Promise((r) => setTimeout(r, 100));
  await new Promise((r) => setTimeout(r, 450));
  const paused: HTMLMediaElement[] = [];
  document.querySelectorAll("audio, video").forEach((el) => {
    const m = el as HTMLMediaElement;
    if (!m.paused) {
      m.pause();
      paused.push(m);
    }
  });
  // The app's own audio elements, made with new Audio() and never added to the page.
  for (const m of liveMedia) if (!m.paused) (m.pause(), paused.push(m));
  const c = currentCtx();
  const wasRunning = c?.state === "running";
  if (wasRunning) await c!.suspend().catch(() => {});
  return () => {
    if (wasRunning) void c!.resume().catch(() => {});
    paused.forEach((m) => void m.play().catch(() => {}));
  };
}
/** Audio elements the app made with new Audio(), so the mic can quieten them (see trackMedia in the players). */
const liveMedia = new Set<HTMLMediaElement>();
export function trackMedia(m: HTMLMediaElement): void {
  liveMedia.add(m);
}
onMediaMade(trackMedia);

/** `expect`: how many words the answer should have, roughly. When the phone cuts the learner off well short of it (a
 * pause mid-sentence ends Android's recogniser), it listens once more for the rest. */
type Opts = { ms: number; signal: AbortSignal; keepAudio?: boolean; done?: AbortSignal; hold?: boolean; lang?: string; expect?: number; onWords?: (said: string) => void };

/** The recogniser alone, for the whole window: restarted if Android ends it early on silence (thinking time). */
async function listenWords(o: Opts, R: new () => Rec): Promise<Heard> {
  releaseMic();
  const restore = await quietForMic();
  const started = performance.now();
  let text = "";
  let alts: string[] = [];
  let confidence: number | null = null;
  let recError: string | null = null;
  // The latest unfinished reading (18 Dec, mic complaints): some phones end without a final result when the window
  // closes or the learner pauses, and everything said was lost. The unfinished reading is kept as the fallback.
  let interim = "";
  let extra = 0;
  let first: number | null = null;
  let spokeAt: number | null = null;
  let doneAt: number | null = null;
  let stop = false;
  let rounds = 0;
  let silent = false;
  let live: Rec | null = null;
  const end = () => {
    stop = true;
    try {
      live?.stop();
    } catch {
      /* not running */
    }
  };
  const timer = setTimeout(end, o.ms);
  o.signal.addEventListener("abort", end, { once: true });
  o.done?.addEventListener("abort", end, { once: true });
  // The meter, from what the recogniser reports (20 Dec, the owner: "a wave line showing your voice is being heard"):
  // there's no sound level on this path, so it's honest events instead. Quiet and low while it waits; up when the
  // recogniser hears speech; a jump each time new words arrive; back down when the speech stops.
  let speaking = false;
  let wordAt = 0;
  const pulse = setInterval(() => {
    const fresh = performance.now() - wordAt < 350;
    emitMic(fresh ? 0.22 + Math.random() * 0.18 : speaking ? 0.1 + Math.random() * 0.12 : 0.02 + Math.random() * 0.015);
  }, 90);
  try {
    for (;;) {
      // Cut short? A pause mid-sentence ends the recogniser on Android: listen once more for the rest (at most twice).
      const words = text ? text.split(/\s+/).length : 0;
      const short = !stop && !!text && !!o.expect && words < Math.ceil(o.expect * 0.6) && extra < 2 && performance.now() - started < o.ms - 1200;
      if (short) extra++;
      else if (stop || text || performance.now() - started >= o.ms) break;
      // Hidden (the learner left the app): the mic can't hear, and every restart beeps. Stop.
      if (typeof document !== "undefined" && document.visibilityState === "hidden") {
        recError = recError || "hidden";
        break;
      }
      // A breath between restarts, and no more than six, so a phone that ends at once can't beep in a loop.
      if (rounds++ > 0) await new Promise((r) => setTimeout(r, 250));
      if (rounds > 6 || stop) break;
      const rec = new R();
      live = rec;
      const before = text;
      const beforeAlts = alts;
      rec.lang = o.lang || "en-GB";
      // Unfinished readings on, so nothing said is lost if the phone ends without a final one.
      rec.interimResults = true;
      // Android's continuous mode repeats and drops words; one utterance at a time is reliable.
      rec.continuous = false;
      rec.maxAlternatives = 5;
      // A continuation round waits at most 2.5 s for more speech, so a short answer that was complete isn't kept waiting.
      let more = false;
      rec.onspeechstart = () => {
        more = true;
        speaking = true;
        if (spokeAt === null) spokeAt = performance.now();
      };
      (rec as unknown as { onsoundstart: (() => void) | null }).onsoundstart = () => (speaking = true);
      (rec as unknown as { onspeechend: (() => void) | null }).onspeechend = () => (speaking = false);
      const cap = before
        ? setTimeout(() => {
            if (!more)
              try {
                rec.stop();
              } catch {
                /* not running */
              }
          }, 2500)
        : null;
      await new Promise<void>((res) => {
        const safety = setTimeout(res, Math.max(1500, o.ms - (performance.now() - started)) + 4000);
        rec.onresult = (e) => {
          const all = Array.from(e.results as ArrayLike<ArrayLike<Alt> & { isFinal?: boolean }>);
          const finals = all.filter((r) => r.isFinal !== false);
          const said = all.map((r) => r[0]!.transcript).join(" ").trim();
          if (said) {
            more = true;
            speaking = true;
            if (said !== interim) wordAt = performance.now();
            interim = [before, said].filter(Boolean).join(" ");
            // The words so far, as you say them (18 Dec, the call: "show what it heard").
            o.onWords?.(interim);
            if (first === null) first = (spokeAt ?? performance.now()) - started;
          }
          if (!finals.length) return;
          const now = finals.map((r) => r[0]!.transcript).join(" ").trim();
          if (!now) return;
          text = [before, now].filter(Boolean).join(" ");
          confidence = finals[finals.length - 1]![0]!.confidence ?? null;
          const readings = [0, 1, 2, 3, 4].map((k) => finals.map((r) => (r[Math.min(k, r.length - 1)] ?? r[0]!).transcript).join(" ")).filter((x, i, xs) => x.trim() && xs.indexOf(x) === i);
          alts = before ? readings.map((m) => `${before} ${m}`) : readings;
          doneAt = performance.now();
        };
        rec.onerror = (e) => {
          recError = e?.error || "error";
          // Mic refused or missing: no point restarting.
          // A brief "aborted" (the phone took the mic back for a moment) is tried again; these can't be.
          if (recError === "not-allowed" || recError === "service-not-allowed" || recError === "audio-capture" || recError === "network") stop = true;
        };
        rec.onend = () => {
          clearTimeout(safety);
          if (cap) clearTimeout(cap);
          res();
        };
        try {
          rec.start();
        } catch {
          clearTimeout(safety);
          res();
        }
      });
      // The phone ended with only an unfinished reading: keep it rather than lose the answer.
      if (interim && interim !== text && interim.length > text.length && text === before) {
        text = interim;
        alts = [interim, ...beforeAlts.map((a) => `${a} ${interim.slice(before.length).trim()}`)].filter((x, i, xs) => x.trim() && xs.indexOf(x) === i);
        doneAt = performance.now();
      }
      // A continuation round that heard nothing more: the answer was complete after all.
      if (before && text === before) {
        if (recError === "no-speech") recError = null;
        break;
      }
      // "no-speech" just means silence so far (thinking): go round again until the window closes.
      if (!text && recError === "no-speech") {
        recError = null;
        silent = true;
      }
    }
    // Only silence the whole way through: say so, so the learner gets the reason.
    if (!text && !recError && silent) recError = "no-speech";
  } finally {
    clearTimeout(timer);
    clearInterval(pulse);
    emitMic(0);
    restore();
  }
  const n = text ? text.split(/\s+/).length : 0;
  return {
    text,
    ms: performance.now() - started,
    samples: new Float32Array(0),
    rate: 200,
    recognised: true,
    blob: null,
    pitch: [],
    levels: [],
    startedAt: started,
    ...(spokeAt !== null && doneAt !== null ? { speechMs: Math.max(300, doneAt - spokeAt) } : n ? { speechMs: n * 380 } : {}),
    // No meter here: count words as voice, so "said nothing" still means nothing was said.
    voiced: n ? Math.max(12, n * 10) : 0,
    firstVoiceMs: first,
    zcr: [],
    alts: alts.length ? alts : text ? [text] : [],
    confidence,
    error: recError,
  };
}

/** `lang`: the recogniser's language, en-GB unless the Spanish track asks for es-ES. Adds to the minutes-spoken tally. */
export async function listen(o: Opts): Promise<Heard> {
  const h = await listenOnce(o);
  addWords(o.lang || "en-GB", h.text || "");
  return h;
}

async function listenOnce(o: Opts): Promise<Heard> {
  if (speechOnly()) {
    const R = ((window as unknown as { SpeechRecognition?: new () => Rec }).SpeechRecognition || (window as unknown as { webkitSpeechRecognition?: new () => Rec }).webkitSpeechRecognition)!;
    return listenWords(o, R);
  }
  const stream = await micStream();
  const c = audioCtx();
  const src = c.createMediaStreamSource(stream);
  const an = c.createAnalyser();
  an.fftSize = 2048;
  src.connect(an);
  const frame = new Float32Array(an.fftSize);
  const levels: number[] = [];
  const zcr: number[] = [];
  const pitch: number[] = [];
  let k = 0;
  const chunks: Blob[] = [];
  const mr = o.keepAudio && typeof MediaRecorder !== "undefined" ? new MediaRecorder(stream) : null;
  mr?.addEventListener("dataavailable", (e) => chunks.push(e.data));
  mr?.start();

  let text = "";
  let alts: string[] = [];
  let confidence: number | null = null;
  let recError: string | null = null;
  const R = ((window as unknown as { SpeechRecognition?: new () => Rec }).SpeechRecognition || (window as unknown as { webkitSpeechRecognition?: new () => Rec }).webkitSpeechRecognition) as (new () => Rec) | undefined;
  const rec = R ? new R() : null;
  if (rec) {
    rec.lang = o.lang || "en-GB";
    rec.interimResults = false;
    rec.continuous = true;
    rec.maxAlternatives = 5;
    rec.onresult = (e) => {
      const results = Array.from(e.results as ArrayLike<ArrayLike<Alt>>);
      text = results.map((r) => r[0]!.transcript).join(" ");
      if (text.trim()) o.onWords?.(text.trim());
      confidence = results.length ? (results[results.length - 1]![0]!.confidence ?? null) : null;
      // The k-th reading of the whole answer: each part's k-th alternative (or its best, when it has fewer).
      alts = [0, 1, 2, 3, 4].map((k) => results.map((r) => (r[Math.min(k, r.length - 1)] ?? r[0]!).transcript).join(" ")).filter((x, i, xs) => x.trim() && xs.indexOf(x) === i);
    };
    rec.onerror = (e) => {
      recError = e?.error || "error";
    };
    try {
      rec.start();
    } catch {
      /* already running */
    }
  }

  const started = performance.now();
  let spoke = 0;
  let quiet = 0;
  let first: number | null = null;
  let floor = 0;
  await new Promise<void>((res) => {
    const tick = () => {
      if (o.signal.aborted || o.done?.aborted) return res();
      an.getFloatTimeDomainData(frame);
      let s = 0;
      for (const v of frame) s += v * v;
      const lv = Math.sqrt(s / frame.length);
      levels.push(lv);
      emitMic(lv);
      let z = 0;
      for (let i = 1; i < frame.length; i++) if ((frame[i]! >= 0) !== (frame[i - 1]! >= 0)) z++;
      zcr.push(z / frame.length);
      // Pitch every other frame (every 40 ms), enough for the shape of a sentence.
      if (k++ % 2 === 0) pitch.push(pitchOf(frame, c.sampleRate));
      // The room's own noise, from the first 160 ms (before anyone speaks): a noisy bus raises the bar for "voice".
      if (k <= 8) floor = Math.max(floor, lv);
      if (lv > Math.max(0.02, floor * 2.5)) {
        if (first === null) first = performance.now() - started;
        spoke++;
        quiet = 0;
      } else quiet++;
      const elapsed = performance.now() - started;
      // Done 0.9 s after the voice stops (not a fixed timer).
      if (elapsed > o.ms || (!o.hold && spoke > 10 && quiet > 45)) return res();
      setTimeout(tick, 20);
    };
    tick();
  });
  emitMic(0);
  rec?.stop();
  mr?.stop();
  // Recognition results arrive just after stop.
  await new Promise((r) => setTimeout(r, 450));
  src.disconnect();
  if (rec && !o.signal.aborted) noteWordsResult(spoke > 10, !!text.trim());
  const samples = new Float32Array(levels.length * 4);
  // Expand the levels into a small signal envelopeOf can read at 200 "samples" a second.
  levels.forEach((v, i) => samples.fill(v, i * 4, i * 4 + 4));
  return { text, ms: performance.now() - started, samples, rate: 200, recognised: !!rec, pitch, levels, startedAt: started, voiced: spoke, firstVoiceMs: first, zcr, alts: alts.length ? alts : text ? [text] : [], confidence, error: recError, blob: chunks.length ? new Blob(chunks, { type: chunks[0]!.type }) : null };
}

/**
 * Why the phone heard nothing, in plain words (the owner, 17 Dec: "We can't hear you… I speak the language well").
 * The recogniser's own reason, so the learner (and we) can tell the voice from the mic or the phone's settings.
 */
export function micReason(error: string, ui: "en" | "es"): string {
  // On iPhone, "service-not-allowed" means Dictation is off, not that the site is blocked.
  const ios = typeof navigator !== "undefined" && /iPhone|iPad|iPod/.test(navigator.userAgent || "");
  if (ios && error === "service-not-allowed")
    return ui === "es" ? "Activa el dictado del iPhone: Ajustes › General › Teclado › Activar dictado. Luego vuelve a cargar la página." : "Turn on iPhone Dictation: Settings › General › Keyboard › Enable Dictation. Then reload the page.";
  const en: Record<string, string> = {
    "no-speech": "The phone heard silence: start speaking just after its beep.",
    network: "The phone's speech service needs an internet connection.",
    "language-not-supported": "This phone can't recognise that language yet: add it in Settings › Google › Voice.",
    "not-allowed": "The microphone is blocked for this site: allow it in the browser's site settings.",
    "service-not-allowed": "The microphone is blocked for this site: allow it in the browser's site settings.",
    "audio-capture": "No microphone found, or another app is using it.",
    aborted: "The listening was cut off before it heard you: often the app's own sound playing at the same moment, or another tab using the mic.",
    hidden: "Stopped while you were away from the app.",
  };
  const es: Record<string, string> = {
    "no-speech": "El móvil solo oyó silencio: habla justo después de su pitido.",
    network: "El reconocimiento de voz del móvil necesita internet.",
    "language-not-supported": "Este móvil aún no reconoce ese idioma: añádelo en Ajustes › Google › Voz.",
    "not-allowed": "El micrófono está bloqueado para esta web: permítelo en los ajustes del navegador.",
    "service-not-allowed": "El micrófono está bloqueado para esta web: permítelo en los ajustes del navegador.",
    "audio-capture": "No hay micrófono, u otra app lo está usando.",
    aborted: "Se cortó la escucha antes de oírte: a menudo por un sonido de la propia app a la vez, u otra pestaña usando el micro.",
    hidden: "Se paró mientras estabas fuera de la app.",
  };
  const d = ui === "es" ? es : en;
  return d[error] ?? (ui === "es" ? `(Motivo del móvil: ${error})` : `(The phone's reason: ${error})`);
}
