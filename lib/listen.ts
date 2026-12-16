"use client";
/**
 * Listening to the learner, on the device: the microphone's loudness 50 times a second (for pace, pauses and rhythm) and,
 * where the browser has it, its speech recognition in British English (for the words). Nothing is recorded or sent:
 * when the window closes, only the numbers and the recognised text are kept. A browser without speech recognition
 * (Firefox) still gets pace and rhythm, and is told the words can't be checked there.
 */
import { audioCtx, emitMic } from "./audio";
import { pitchOf } from "./pitch";

type Rec = { lang: string; interimResults: boolean; continuous: boolean; maxAlternatives: number; start(): void; stop(): void; onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null; onend: (() => void) | null; onerror: (() => void) | null };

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
  /** When the voice first came in, in ms after the window opened (null: never). */
  firstVoiceMs: number | null;
  /** How often the signal crosses zero in each frame (0–1), beside `levels`: hissy sounds (s, sh, f) are high, vowels low. */
  zcr: number[];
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
export async function listen(o: { ms: number; signal: AbortSignal; keepAudio?: boolean; done?: AbortSignal; hold?: boolean }): Promise<Heard> {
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
  const R = ((window as unknown as { SpeechRecognition?: new () => Rec }).SpeechRecognition || (window as unknown as { webkitSpeechRecognition?: new () => Rec }).webkitSpeechRecognition) as (new () => Rec) | undefined;
  const rec = R ? new R() : null;
  if (rec) {
    rec.lang = "en-GB";
    rec.interimResults = false;
    rec.continuous = true;
    rec.maxAlternatives = 1;
    rec.onresult = (e) => {
      text = Array.from(e.results as ArrayLike<ArrayLike<{ transcript: string }>>).map((r) => r[0]!.transcript).join(" ");
    };
    rec.onerror = () => {};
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
      if (lv > 0.02) {
        if (first === null) first = performance.now() - started;
        spoke++;
        quiet = 0;
      } else quiet++;
      const elapsed = performance.now() - started;
      if (elapsed > o.ms || (!o.hold && spoke > 10 && quiet > 60)) return res();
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
  const samples = new Float32Array(levels.length * 4);
  // Expand the levels into a small signal envelopeOf can read at 200 "samples" a second.
  levels.forEach((v, i) => samples.fill(v, i * 4, i * 4 + 4));
  return { text, ms: performance.now() - started, samples, rate: 200, recognised: !!rec, pitch, levels, startedAt: started, voiced: spoke, firstVoiceMs: first, zcr, blob: chunks.length ? new Blob(chunks, { type: chunks[0]!.type }) : null };
}
