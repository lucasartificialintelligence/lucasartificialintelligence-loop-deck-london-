/**
 * The lesson format. A lesson is a timeline of segments, played in order, eyes-free.
 *
 *   say     one of the three voices speaks (the Guide, Student A, Student B), in English or Spanish
 *   prompt  the Guide asks in Spanish; a chime opens the speaking window; the learner answers out loud; the model answer
 *           follows. Each prompt lists every answer that counts: the clear British form and the London street form.
 *   rhythm  a beat plays and the learner speaks a chunk with the stressed syllables on the beat
 *   xray    a fast London phrase, then slowed down with how the words fuse, then fast again
 *   recall  filled at play time from the learner's recall queue (phrases they found hard 1, 3 and 7 days ago)
 *   street  a Londoner speaks at street speed; the learner answers in their own words; it branches
 *   decode  "what did the Londoner just say?": a fast London line, and the learner says it back in plain English
 *   peel    the peel-back listening loop: a raw street hit, hunt for one anchor word, the fused pieces revealed, then
 *           the line again at speed and over noise (the speed and clutter ladder)
 *   pair    spot the trap: one of two near-identical lines is played; the learner says which one they heard
 *   subtext what they said vs what they meant: a British line, a beat to think, then its real meaning
 *   shadow  shadow and groove: listen with a pulse, speak along at 0.85×, then solo on the beat
 *   sfx     a short London sound (espresso machine, Tube doors, rain, a pub) to set the scene; made, not recorded
 *
 * A segment plays its recorded stem when there is one (recorded in /studio) and the device's voice when there isn't.
 */

/** guide, Ana (a), Diego (b), and a Londoner in the street simulations (local). */
export type Voice = "guide" | "a" | "b" | "local";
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
  | "cognate"
  | "tense"
  | "polite"
  | "false-friend"
  | "silent-letter"
  | "b-v"
  | "weak-form";

/** One answer that counts: the clear British form, or (street) the London form. */
export type Answer = { text: string; street?: boolean };
/** The tune a line should end on: down (decided), up (checking), or down-up (polite, with a "but" in it). */
export type Tune = "fall" | "rise" | "fall-rise";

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
  /** More mistakes Diego can make here, one picked each time (the one matching the learner's weakest sound first). */
  mistakes?: { said: string; fix: string; tag?: Tag }[];
  /** Grow the sentence: after the model answer, the same sentence made longer, step by step (Spanish cue → English). */
  grow?: { es: string; answers: Answer[] }[];
  /** Asked instead of the original when this prompt comes back in recall: a sibling, so it is built, not parroted. */
  twist?: { es: string; answers: Answer[] };
  /** The tune the answer should end on, when it matters (questions, polite requests). */
  tune?: Tune;
  /** A 10-second physical reset said before the prompt: where the sound lives in the mouth, not a spelling rule. */
  reset?: string;
};

/** "What did the Londoner just say?": a fast line (as said), then the learner says it back in plain English. */
export type DecodeSegment = {
  id: string;
  kind: "decode";
  /** As a Londoner says it, spelled the way it sounds: "Wotcha gonna do?". The Londoner's stem says this. */
  fast: string;
  /** Plain English: what counts as understood. */
  answers: Answer[];
  /** In Spanish, what it means. */
  es: string;
  tags: Tag[];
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

/**
 * A turn in a street simulation (modules 4, 8, 12): a Londoner says something at street speed, the learner answers in
 * their own words, and the conversation branches. A good answer (overall 70+ and the key words said) gets the natural
 * reply; a hesitant or incomplete one gets a London clarification and one more go, then the reply either way.
 */
export type StreetSegment = {
  id: string;
  kind: "street";
  /** What the Londoner says. */
  line: string;
  /** A whisper from the Guide, in Spanish: what is being asked. */
  hintEs: string;
  /** Answers that count, as in a prompt. */
  answers: { text: string; street?: boolean }[];
  /** Words that must be there for the answer to work (any one of each group). */
  keys: string[][];
  /** The Londoner's reply to a good answer. */
  good: string;
  /** The clarification after a weak one. */
  retry: string;
  think?: number;
  tags: Tag[];
  /** What the line means, in Spanish, for "what does that mean?" (defaults to the hint). */
  meaningEs?: string;
  /** After a short good answer, a nudge to make it longer: the piece to add (English) and its Spanish. */
  stretch?: { es: string; en: string };
};

/** The peel-back listening loop. */
export type PeelSegment = {
  id: string;
  kind: "peel";
  /** As said, spelled as it sounds ("D'yuh reckon it's gonna rain?"). Shown only after the reveal. */
  fast: string;
  /** The full words. */
  full: string;
  /** The fused pieces, with " – " between them. */
  slow: string;
  es: string;
  /** The anchor hunt: the Guide's question in Spanish, and the words that count as caught. */
  askEs: string;
  anchors: string[];
  /** The last rung of the ladder: the line again over this background (default: the café). */
  clutter?: "cafe" | "tube";
  tags: Tag[];
};

/** Spot the trap: two lines that sound nearly the same. One is played; the learner says it back. */
export type PairSegment = {
  id: string;
  kind: "pair";
  a: { en: string; es: string };
  b: { en: string; es: string };
  tags: Tag[];
};

/** What they said vs what they meant. */
export type SubtextSegment = {
  id: string;
  kind: "subtext";
  line: string;
  voice?: Voice;
  /** What the words say, and what they mean, in Spanish. */
  saidEs: string;
  meantEs: string;
  tune?: Tune;
  tags: Tag[];
};

/** Shadow and groove: listen with the pulse, speak along at 0.85×, then solo on the beat. Capitals mark the stresses. */
export type ShadowSegment = { id: string; kind: "shadow"; chunk: string; bpm: number; tags: Tag[] };

export type Sfx = "espresso" | "doors" | "rain" | "pub" | "bell";
export type SfxSegment = { id: string; kind: "sfx"; sound: Sfx };

export type Segment = SaySegment | PromptSegment | RhythmSegment | XraySegment | RecallSegment | StreetSegment | DecodeSegment | PeelSegment | PairSegment | SubtextSegment | SfxSegment | ShadowSegment;

/** A hints & tips card: the formula before the drill. The same shape on both tracks (lib/spanish.ts EsCard). */
export type TipCardData = { title: string; lead?: string; rows: { say: string; means: string; then?: string; sound?: string; /** Word by word (18 Dec): how the phrase is built, in the learner's language. */ lit?: string }[]; rule?: { from: string; to: string; ex: string }[]; rules?: string[]; note?: string };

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
  /**
   * core: the twelve modules (Track A). grammar: sentence architecture by ear (Track B). lab: a 6–8 minute drill
   * (Track C). check: a placement check or a spoken checkpoint. Missing means core.
   */
  track?: "core" | "grammar" | "lab" | "check" | "pack" | "rescue" | "intro" | "tip";
  /** Hints & tips (content/english-tips.ts): the quick-reference card shown above the player, in Spanish. */
  card?: TipCardData;
  card2?: TipCardData;
  /** B1–B2 pocket cheat sheet (17 Dec): the formula, the natural way to say it, and one trap. */
  recap?: Recap;
  /** The Ana and Diego story: what happened before this episode, and a hint of what comes next (Spanish, spoken). */
  episode?: { beforeEs: string; afterEs: string };
  /** For grammar lessons, what it builds, in plain words ("because / although / unless"). */
  grammarFocus?: string;
  /** A background this lesson always plays over (street-noise labs), whatever the learner's setting. */
  bed?: "studio" | "cafe" | "tube";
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
  /** device: scored on the phone; self: the learner graded it (no speech recognition); speechace: server (off). */
  engine: "device" | "self" | "speechace";
  /** The voice's rise and fall in semitones (learner, and the recorded model when there is one), for the pitch curve. */
  pitch?: { take: (number | null)[]; model: (number | null)[] | null; movement: number };
  /** What was being answered, for the readiness radar: a prompt, a street turn (first go or the retry), a decode, a rhythm drill. */
  kind?: "prompt" | "street" | "street-retry" | "decode" | "rhythm" | "peel" | "pair" | "tap" | "tap-ear";
  /** How long after the chime the voice started, for adaptive pacing. */
  latencyMs?: number;
  /** A thinking-out-loud phrase the learner opened with ("let me think"), set aside before scoring. */
  staller?: string;
  /** How sure the phone's recogniser was (0–1): low means the words shown may not be what was said. */
  confidence?: number;
  /** The four parts of pronunciation, estimated on the phone (see lib/pillars.ts). Null where it can't be measured. */
  pillars?: { sound: number; connected: number; rhythm: number | null; tune: number | null };
  /** The tune heard at the end of the answer, and the one the line wanted. */
  tune?: { heard: "fall" | "rise" | "fall-rise" | "flat" | null; wanted: Tune | null };
};

/** Three lines to take away from a B1–B2 lesson: the core formula, how it sounds natural or fast, and one Ojo trap. */
export type Recap = { formula: string; natural: string; ojo: string };
