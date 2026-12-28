/**
 * The other direction (Gemini, 17 Dec, "bidirectional direction selector"): English speakers learning Spanish, out loud.
 * Loop Deck's main course goes Spanish → London English; this track goes English → Spanish, with the traps English
 * speakers fall into: false friends (embarazada, actualmente, librería, realizar, excitado), ser and estar, gender
 * agreement, age with tener, "hay". Scoring is on the phone, like the rest: the recogniser listens in Spanish, the words
 * are compared accent-free, and each trap is named with its fix. Pronunciation (clean vowels, no glide) is taught by
 * the Guide's tips; a text transcript can't measure it, so it is never scored.
 */
import { BRAND, ENGLISH_COURSE } from "@/lib/brand";
import { align } from "./score";

export type Direction = "es_to_en" | "en_to_es";

export const DIRECTIONS: Record<Direction, { uiLang: "es" | "en"; target: "en" | "es"; title: string; tagline: string; home: string; label: string }> = {
  es_to_en: { uiLang: "es", target: "en", title: `${BRAND}: ${ENGLISH_COURSE}`, tagline: "Habla inglés de Londres a puro oído y voz, sin apuntes.", home: "/", label: "🇬🇧 Aprender inglés" },
  en_to_es: { uiLang: "en", target: "es", title: "Loop Deck: Conversational Spanish", tagline: "Speak real Spanish out loud, with its own rhythm. No grammar tables.", home: "/spanish", label: "🇪🇸 Learn Spanish" },
};

export const DIRECTION_KEY = "loopdeck.direction";

export type EsTrap = "false-friend" | "ser-estar" | "gender" | "age" | "hay" | "ing" | "never-changes" | "mejores" | "el-la-lo" | "before" | "pair" | "para-por" | "command" | "personal-a" | "hace" | "how" | "would" | "que" | "bueno-bien" | "tu-te-ti" | "job" | "in-front" | "al" | "de-acuerdo" | "lo-la" | "was" | "ado" | "dijo" | "when" | "acabo-de";
export const TRAP_EN: Record<EsTrap, string> = {
  "false-friend": "a false friend",
  "ser-estar": "ser or estar",
  gender: "masculine or feminine",
  age: "age with tener",
  hay: "hay (there is)",
  ing: "the -ing word after estaba",
  "never-changes": "había, hay, habrá and habría never change",
  mejores: "mejor for one thing, mejores for more",
  "el-la-lo": "el, la or lo",
  before: "mejor and peor go before the word",
  pair: "the other word of the pair",
  "para-por": "para or por",
  command: "the -a or -e ending",
  "personal-a": "the little a before a person",
  hace: "hace before the time, for ago",
  how: "how big, how expensive",
  would: "the whole word, then -ía",
  que: "que, which Spanish never leaves out",
  "bueno-bien": "bueno / malo for a thing, bien / mal for how it's done",
  "tu-te-ti": "tú, te or ti",
  job: "no un or una before a job",
  "in-front": "the little word goes in front",
  al: "a + el = al, de + el = del",
  "de-acuerdo": "estoy de acuerdo, with de",
  "lo-la": "lo for an el thing, la for a la thing",
  was: "era / estaba with no set time, fui / estuve for a set stretch",
  ado: "-ado or -ido after haber",
  dijo: "dijo for he or she, dije for I",
  when: "estaba for yesterday, estoy for today, estaré for tomorrow",
  "acabo-de": "acabo de, with de, then the plain doing word",
};

/** One thing to say, in English, and its Spanish. `watch`: a slip English speakers make here, and the fix. */
export type EsPrompt = {
  id: string;
  kind: "prompt";
  cue: string;
  tip?: string;
  answers: string[];
  think?: number;
  watch?: { said: string; tag: EsTrap; fix: string }[];
  /** Other ways to answer (Gemini, 17 Dec: steer a real exchange): heard and shown after the model, e.g. simple, polite, ask to clarify. */
  ways?: { label: string; text: string }[];
};
/** A line said. `rate`: natural speed for real-speech lines (the player's speed otherwise). */
export type EsSay = { id: string; kind: "say"; lang: "en" | "es"; text: string; rate?: number };
export type EsSegment = EsPrompt | EsSay;
/** A quick-reference card shown above a lesson (hints & tips): the formula before the drill. */
export type EsCard = { title: string; lead?: string; rows: { say: string; means: string; then?: string; sound?: string; /** Word by word (18 Dec): how the phrase is built, in the learner's language. */ lit?: string }[]; rule?: { from: string; to: string; ex: string }[]; rules?: string[]; note?: string };
export type EsLesson = { id: string; module: number; title: string; goal: string; minutes: number; segments: EsSegment[]; trains?: string; card?: EsCard; card2?: EsCard; tags?: string[]; recap?: import("./types").Recap };

const UNITS = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve", "veinte", "veintiuno", "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve"];
const TENS = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];

/** 0–99 in Spanish words, as the recogniser may write a number as digits. */
const HUNDREDS = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];
export function numberEs(n: number): string {
  if (n < 30) return UNITS[n]!;
  if (n < 100) return TENS[Math.floor(n / 10)]! + (n % 10 ? ` y ${UNITS[n % 10]}` : "");
  if (n === 100) return "cien";
  if (n < 1000) return HUNDREDS[Math.floor(n / 100)]! + (n % 100 ? ` ${numberEs(n % 100)}` : "");
  if (n === 1000) return "mil";
  if (n < 10000) return `${n < 2000 ? "mil" : `${numberEs(Math.floor(n / 1000))} mil`}${n % 1000 ? ` ${numberEs(n % 1000)}` : ""}`;
  return String(n);
}

/** Money as said (28 Dec): "3 €", "€3", "3€" → "tres euros"; "1,50 €" → "un euro cincuenta"; "2.50€" too. */
export function eurosEs(s: string): string {
  const said = (e: number, c: number) => `${e === 1 ? "un euro" : `${numberEs(e)} euros`}${c ? ` ${numberEs(c)}` : ""}`;
  return s
    .replace(/€\s?(\d{1,4})(?:[.,](\d{2}))?/g, (_m, e: string, c?: string) => ` ${said(+e, c ? +c : 0)} `)
    .replace(/(\d{1,4})(?:[.,](\d{2}))?\s?(?:€|eur\b)/gi, (_m, e: string, c?: string) => ` ${said(+e, c ? +c : 0)} `);
}

/** Lower case, accents and punctuation off, numbers as words: "¿Dónde está?" = "donde esta". */
export function normEs(s: string): string {
  return s
    .toLowerCase()
    .replace(/[€\d][\d€.,\s]*(?:€|eur\b)?/gi, (m) => eurosEs(m))
    .replace(/\b\d{1,4}\b/g, (d) => numberEs(Number(d)))
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9ñ ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
export const wordsEs = (s: string) => normEs(s).split(" ").filter(Boolean);

const SER = /\b(soy|eres|es|somos|sois|son)\b/;
const ESTAR = /\b(estoy|estas|esta|estamos|estais|estan)\b/;

/** The traps a transcript shows against the closest correct answer: the prompt's own, then ser/estar, gender, age, hay. */
export function trapsEs(p: EsPrompt, heard: string, target: string): { tag: EsTrap; fix: string }[] {
  const h = normEs(heard);
  const t = normEs(target);
  const all = p.answers.map(normEs);
  const out: { tag: EsTrap; fix: string }[] = [];
  // A slip counts when it was said as whole words and isn't itself part of a right answer ("son mejor" is not in "son mejores").
  for (const w of p.watch || []) {
    const said = new RegExp(`\\b${normEs(w.said)}\\b`);
    if (said.test(h) && !all.some((a) => said.test(a))) out.push({ tag: w.tag, fix: w.fix });
  }
  const has = (tag: EsTrap) => out.some((x) => x.tag === tag);
  if (!has("ser-estar") && ESTAR.test(t) && !all.some((a) => SER.test(a)) && SER.test(h) && !ESTAR.test(h)) out.push({ tag: "ser-estar", fix: "Use estar here: for where something is, and for how someone is right now (estoy cansado, está a la izquierda)." });
  if (!has("ser-estar") && SER.test(t) && !all.some((a) => ESTAR.test(a)) && ESTAR.test(h) && !SER.test(h)) out.push({ tag: "ser-estar", fix: "Use ser here: for what something is like, who someone is, where they're from (es pequeña, soy de Londres)." });
  if (!has("age") && /\btengo\b.*\banos\b/.test(t) && /\bsoy\b/.test(h) && !/\btengo\b/.test(h)) out.push({ tag: "age", fix: "In Spanish you have years: tengo veintiocho años, never soy veintiocho." });
  if (!has("hay") && /^hay\b|\bhay\b/.test(t) && !/\bhay\b/.test(h) && /\b(esta|es) (un|una)\b/.test(h)) out.push({ tag: "hay", fix: "For 'is there' or 'there is', Spanish says hay: ¿hay un supermercado cerca?" });
  if (!has("gender")) {
    const hw = new Set(h.split(" "));
    const tw = t.split(" ");
    const flip = (w: string) => w.replace(/([oa])(s?)$/, (_m, v: string, pl: string) => `${v === "o" ? "a" : "o"}${pl}`);
    const allWords = new Set(all.flatMap((a) => a.split(" ")));
    const flipped = tw.find((w) => /[oa]s?$/.test(w) && w.length > 3 && !hw.has(w) && hw.has(flip(w)) && !allWords.has(flip(w)));
    if (flipped) out.push({ tag: "gender", fix: `Match the noun: ${flipped}. A feminine noun (la cocina, la casa) takes -a; a masculine one (el piso) takes -o.` });
  }
  return out;
}

export type EsResult = { score: number; target: string; heard: string; words: { word: string; status: "ok" | "near" | "missed" }[]; traps: { tag: EsTrap; fix: string }[] };

/** Score what was heard (any of the recogniser's readings) against the closest correct answer. 10 points off per trap. */
export function gradeEs(p: EsPrompt, readings: string[]): EsResult {
  let best: EsResult | null = null;
  for (const heard of readings.filter((x) => x.trim())) {
    for (const target of p.answers) {
      const w = align(target, heard, wordsEs);
      const raw = w.length ? ((w.filter((x) => x.status === "ok").length + 0.6 * w.filter((x) => x.status === "near").length) / w.length) * 100 : 0;
      const extra = Math.max(0, wordsEs(heard).length - w.length - 2) * 4; // a lot more said than asked
      const traps = trapsEs(p, heard, target);
      const score = Math.max(0, Math.min(100, Math.round(raw - extra - traps.length * 10)));
      if (!best || score > best.score) best = { score, target, heard, words: w, traps };
    }
  }
  return best ?? { score: 0, target: p.answers[0] ?? "", heard: "", words: wordsEs(p.answers[0] ?? "").map((word) => ({ word, status: "missed" as const })), traps: [] };
}

/** What the Guide says after an answer, in English. */
/**
 * "Why not yet?" (28 Dec): after a miss, one plain line on what kind of miss it was, so a near miss teaches rather than
 * stings. Grammar (a named trap), a word missing, close on sound (every word there, one or two not quite), or not heard.
 * The words heard are the phone's estimate.
 */
export function whyNotYet(r: EsResult): string {
  if (r.score >= 85) return "";
  if (!r.heard) return "Nothing came through to the phone. Try again a little louder, or closer to the mic.";
  if (r.traps[0]) return `Understood, but the grammar slipped: ${TRAP_EN[r.traps[0].tag]}.`;
  const missed = r.words.filter((w) => w.status === "missed").map((w) => w.word);
  const near = r.words.filter((w) => w.status === "near").map((w) => w.word);
  if (missed.length) return `A word was missing or not heard: ${missed.slice(0, 3).join(", ")}. The rest was there.`;
  if (near.length) return `Every word was there; ${near.slice(0, 2).join(" and ")} sounded a little off to the phone.`;
  return "Close. Say it once more at your own pace.";
}

export function feedbackEs(r: EsResult): string {
  if (r.traps[0]) return `Careful: ${TRAP_EN[r.traps[0].tag]}. ${r.traps[0].fix}`;
  if (r.score >= 85) return "Spot on.";
  if (r.score >= 65) {
    const miss = r.words.filter((w) => w.status !== "ok").map((w) => w.word);
    return miss.length ? `Nearly. Listen for: ${miss.slice(0, 3).join(", ")}.` : "Nearly there.";
  }
  if (!r.heard) return "I didn't catch that. Here it is:";
  return "Listen, and say it after me:";
}

export type EsAttempt = { lessonId: string; promptId: string; score: number; at: string; traps: EsTrap[] };
