/**
 * The lesson format. A lesson is a timeline of segments, played in order, eyes-free.
 *
 *   say     one of the three voices speaks (the Guide, Student A, Student B), in English or Spanish
 *   prompt  the Guide asks in Spanish; a chime opens the speaking window; the learner answers out loud; the model answer
 *           follows. Each prompt lists every answer that counts: the clear British form and the London street form.
 *   rhythm  a beat plays and the learner speaks a chunk with the stressed syllables on the beat
 *   xray    a fast London phrase, then slowed down with how the words fuse, then fast again
 *   recall  filled at play time from the learner's recall queue (phrases they found hard 1, 3 and 7 days ago)
 *
 * A segment plays its recorded stem when there is one (recorded in /studio) and the device's voice when there isn't.
 */

export type Voice = "guide" | "a" | "b";
export type Lang = "en" | "es";
export type Flavour = "neutral" | "rioplatense" | "andean" | "caribbean" | "spain";

/** What a prompt practises, for the weakest-sound bank and the micro-drills. */
export type Tag =
  | "schwa"
  | "gonna"
  | "wanna"
  | "glottal-t"
  | "silent-h"
  | "e-before-s"
  | "final-s"
  | "final-consonant"
  | "th"
  | "linking"
  | "stress"
  | "dark-l"
  | "diphthong"
  | "age"
  | "cognate";

export type SaySegment = {
  id: string;
  kind: "say";
  voice: Voice;
  lang: Lang;
  text: string;
  /** Spanish wording for a flavour, where it differs (vos for Rioplatense, usted for Andean). */
  variants?: Partial<Record<Flavour, string>>;
};

export type PromptSegment = {
  id: string;
  kind: "prompt";
  /** The Guide's question, in Spanish. */
  es: string;
  variants?: Partial<Record<Flavour, string>>;
  /** Every answer that counts. The first is the clear British form; any marked street is the London form. */
  answers: { text: string; street?: boolean }[];
  /** Seconds of thinking time before the model answer, at the "normal" setting. */
  think?: number;
  tags: Tag[];
  /** A Student B mistake to hear corrected after it, if any. */
  mistake?: { said: string; fix: string };
};

export type RhythmSegment = {
  id: string;
  kind: "rhythm";
  /** The chunk, with the stressed syllables in capitals: "i'm GONna GRAB a COFfee". */
  chunk: string;
  bpm: number;
  tags: Tag[];
};

export type XraySegment = {
  id: string;
  kind: "xray";
  /** As a Londoner says it. */
  fast: string;
  /** How the words fuse, slowed down: "D'yuh – wanna – grab – a drink". */
  slow: string;
  /** What it means in full. */
  full: string;
  /** In Spanish, what it means. */
  es: string;
  tags: Tag[];
};

export type RecallSegment = { id: string; kind: "recall"; count: number };

export type Segment = SaySegment | PromptSegment | RhythmSegment | XraySegment | RecallSegment;

export type Lesson = {
  id: string;
  module: number;
  title: string;
  /** In Spanish, for the list. */
  titleEs: string;
  /** What the learner can say by the end, in Spanish. */
  goalEs: string;
  minutes: number;
  segments: Segment[];
};

/** One spoken attempt's scores and measurements. No audio, no words of the learner's own beyond the recognised text. */
export type Attempt = {
  lessonId: string;
  segmentId: string;
  at: string;
  target: string;
  heard: string;
  matched: string | null;
  street: boolean;
  scores: { accuracy: number; completeness: number; flow: number; rhythm: number | null; overall: number };
  timing: { ms: number; wordsPerSec: number; pauses: number };
  flags: { tag: Tag; note: string }[];
  words: { word: string; status: "ok" | "near" | "missed" }[];
  engine: "device" | "speechace";
};
