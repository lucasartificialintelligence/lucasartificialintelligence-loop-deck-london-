/**
 * GCSE practice checks and the practice report (19 Dec). Plain rules on what the phone heard: did each role-play
 * task get the right kind of answer, did you say when things happened and why, did you keep going on the unseen
 * questions, how much of the reading the phone caught, how the dictation and listening went. Bands are a practice
 * estimate; only a teacher or the examiner gives marks. No grammar words in anything the learner reads.
 */
import { ASK_WORDS, type RoleTask, type Tier } from "@/content/gcse";
import { checkTalk, modelHits } from "./talk";

export const plain = (s: string) => ` ${s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-zñ'\s]/g, " ").replace(/\s+/g, " ").trim()} `;
const hasAny = (text: string, words: string[]) => {
  const t = plain(text);
  return words.some((w) => t.includes(` ${plain(w).trim()} `));
};

const PAST = ["ayer", "pasado", "pasada", "fui", "fuimos", "fue", "hice", "hicimos", "tuve", "tuvimos", "comi", "comimos", "vi", "vimos", "visite", "visitamos", "jugue", "jugamos", "estuve", "estuvimos", "era", "habia", "estaba", "iba"];
const FUTURE = ["voy a", "vamos a", "va a", "ire", "iremos", "hare", "haremos", "sere", "manana", "que viene", "proximo", "proxima", "en el futuro", "me gustaria", "quiero", "cuando sea", "cuando termine"];
const OPINION = ["creo que", "pienso que", "en mi opinion", "me gusta", "me encanta", "no me gusta", "prefiero", "me parece", "para mi", "odio"];
const ASKBACK = ["y tu", "y usted", "y a ti", "y a usted", "tu que piensas", "que opinas tu", "y vosotros"];
const REPAIR = ["puede repetir", "puedes repetir", "repite", "repita", "mas despacio", "no entiendo", "a ver", "pues", "es una buena pregunta", "no estoy seguro", "no estoy segura", "como se dice"];

/** One role-play task: an answer of a few words with the right kind of word in it (or, for "ask", a question). */
export function roleOk(task: RoleTask, heard: string): boolean {
  const t = heard.trim();
  if (t.split(/\s+/).length < 2) return false;
  if (task.ask) return hasAny(t, ASK_WORDS) && (!task.keys.length || hasAny(t, task.keys) || t.split(/\s+/).length >= 3);
  return !task.keys.length || hasAny(t, task.keys);
}

/** What one spoken answer shows. */
/** The word that earned each tick, so the tick shows its proof ("why ✓ porque"). */
const WHY_W = ["porque", "por eso", "ya que", "asi que"];
const JOIN_W = ["pero", "tambien", "ademas", "luego", "despues", "y", "o"];
const firstOf = (text: string, words: string[]) => {
  const t = plain(text);
  const hit = words.map((w) => ({ w, i: t.indexOf(` ${plain(w).trim()} `) })).filter((x) => x.i >= 0).sort((a, b) => a.i - b.i)[0];
  if (!hit) return "";
  // Back to the learner's own spelling (accents kept).
  const words2 = text.split(/\s+/);
  const n = hit.w.split(" ").length;
  const at = plain(text).trim().split(" ").findIndex((_, k, all) => all.slice(k, k + n).join(" ") === plain(hit.w).trim());
  return at >= 0 ? words2.slice(at, at + n).join(" ").replace(/[¿?¡!.,;:]+/g, "") : hit.w;
};
/** «¿Y tú?» is asking back, not joining two ideas: take it out before looking for joining words. */
const accents = (w: string) => w.replace(/a/g, "[aá]").replace(/e/g, "[eé]").replace(/i/g, "[ií]").replace(/o/g, "[oó]").replace(/u/g, "[uú]");
const withoutAskBack = (text: string) => ASKBACK.reduce((t, a) => t.replace(new RegExp(`(?<!\\p{L})${accents(a).replace(/ /g, "\\s+")}(?!\\p{L})`, "giu"), " "), text);
export function proof(text: string) {
  return { past: firstOf(text, PAST), future: firstOf(text, FUTURE), opinion: firstOf(text, OPINION), why: firstOf(text, WHY_W), join: firstOf(withoutAskBack(text), JOIN_W), askBack: firstOf(text, ASKBACK) };
}

/** Describing a picture: who, where, doing what, what you think (ticked as you go). */
const WHO = ["hay", "familia", "personas", "persona", "chico", "chica", "nino", "nina", "ninos", "padre", "madre", "hombre", "mujer", "alumnos", "alumno", "alumna", "profesora", "profesor", "amigos", "gente", "dos", "tres"];
const WHERE = ["parque", "estacion", "clase", "aula", "playa", "casa", "calle", "tren", "instituto", "colegio", "en un", "en una", "en el", "en la"];
const THINK = ["creo que", "pienso que", "parece", "parecen", "me parece", "en mi opinion", "seguramente", "quizas"];
export function photoChecklist(text: string) {
  const t = plain(text);
  const doing = /\b(esta|estan) \w+(ando|iendo|yendo)\b/.test(t) || hasAny(text, ["comen", "come", "juegan", "juega", "esperan", "espera", "hablan", "habla", "trabajan", "trabaja", "escribe", "escriben", "llevan", "lleva", "viajan"]);
  return { who: hasAny(text, WHO), where: hasAny(text, WHERE), doing, think: hasAny(text, THINK) };
}

export function features(text: string) {
  const c = checkTalk(text, "es", 0);
  return { words: c.words, why: c.why, join: checkTalk(withoutAskBack(text), "es", 0).join, past: hasAny(text, PAST), future: hasAny(text, FUTURE), opinion: hasAny(text, OPINION), repair: hasAny(text, REPAIR), askBack: hasAny(text, ASKBACK) };
}

/** The reading aloud: the share of words the phone caught (an estimate, not how they sounded). */
export const readCaught = (text: string, heard: string) => {
  const h = modelHits(text, heard);
  return h.length ? h.filter((w) => w.hit).length / h.length : 0;
};

/** Letters in a passage that trip people up, with a plain tip, for "sounds to practise". */
export const SOUNDS: { re: RegExp; label: string; tip: string }[] = [
  { re: /ll/i, label: "ll", tip: "«ll» sounds like the y in «yes»: llamo, calle." },
  { re: /j|g[ei]/i, label: "j / ge / gi", tip: "A breathy sound from the back of the throat: Jorge, viaje, gente." },
  { re: /\bh/i, label: "h", tip: "«h» is silent: hermano, hoy, hacer." },
  { re: /rr|\br/i, label: "rr", tip: "A rolled «r» at the start of a word or for «rr»: perro, Roberto." },
  { re: /ñ/i, label: "ñ", tip: "«ñ» is like «ny» in «canyon»: año, pequeño." },
  { re: /[áéíóú]/i, label: "little marks", tip: "The little mark shows the strong beat: Málaga, típicos." },
  { re: /z|c[ei]/i, label: "z / ce / ci", tip: "In Spain «z», «ce» and «ci» sound like «th» in «think»: cerca, cinco, zapato." },
];
export const soundsIn = (text: string) => SOUNDS.filter((s) => s.re.test(text));

export type Part = "role" | "read" | "photo" | "listen";
export type Result = {
  tier: Tier;
  theme: string;
  role?: boolean[];
  read?: { caught: number; answers: string[] };
  photo?: { answers: string[] };
  listen?: { dict: number; dictOf: number; qs: number; qsOf: number };
};

export type Band = "start" | "solid" | "strong";
export const band = (x: number): Band => (x >= 0.75 ? "strong" : x >= 0.4 ? "solid" : "start");

export type Criterion = { id: "message" | "range" | "going" | "reading" | "listening"; score: number | null };

/** The report: each area as a 0–1 practice estimate (null when that part wasn't tried). */
export function report(r: Result): Criterion[] {
  const target = r.tier === "H" ? 14 : 8;
  const spoken = [...(r.read?.answers ?? []), ...(r.photo?.answers ?? [])].filter((a) => a.trim());
  const f = spoken.map(features);
  const roleShare = r.role?.length ? r.role.filter(Boolean).length / r.role.length : null;
  const answered = [...(r.read?.answers ?? []), ...(r.photo?.answers ?? [])];
  const answeredShare = answered.length ? answered.filter((a) => a.trim().split(/\s+/).length >= 3).length / answered.length : null;
  const message = roleShare === null && answeredShare === null ? null : roleShare === null ? answeredShare : answeredShare === null ? roleShare : (roleShare + answeredShare) / 2;
  // Range: of when (before), when (later), opinion, why, joining ideas: how many showed up at least once.
  const range = f.length ? [f.some((x) => x.past), f.some((x) => x.future), f.some((x) => x.opinion), f.some((x) => x.why), f.some((x) => x.join)].filter(Boolean).length / 5 : null;
  const going = f.length ? Math.min(1, f.reduce((n, x) => n + Math.min(1, x.words / target), 0) / f.length + (f.some((x) => x.repair) ? 0.1 : 0) + (f.some((x) => x.askBack) ? 0.1 : 0)) : null;
  const reading = r.read ? r.read.caught : null;
  const listening = r.listen ? (r.listen.dict / Math.max(1, r.listen.dictOf) + r.listen.qs / Math.max(1, r.listen.qsOf)) / 2 : null;
  return [
    { id: "message", score: message },
    { id: "range", score: range },
    { id: "going", score: going },
    { id: "reading", score: reading },
    { id: "listening", score: listening },
  ];
}

/** What was missing from the range, for the "fix next" line. */
export function missing(r: Result): ("past" | "future" | "opinion" | "why" | "join")[] {
  const f = [...(r.read?.answers ?? []), ...(r.photo?.answers ?? [])].filter((a) => a.trim()).map(features);
  if (!f.length) return [];
  const out: ("past" | "future" | "opinion" | "why" | "join")[] = [];
  if (!f.some((x) => x.past)) out.push("past");
  if (!f.some((x) => x.future)) out.push("future");
  if (!f.some((x) => x.opinion)) out.push("opinion");
  if (!f.some((x) => x.why)) out.push("why");
  if (!f.some((x) => x.join)) out.push("join");
  return out;
}

/** The weakest area tried (the next practice starts there). */
export function weakest(cs: Criterion[]): Criterion["id"] | null {
  const tried = cs.filter((c) => c.score !== null) as { id: Criterion["id"]; score: number }[];
  if (!tried.length) return null;
  return tried.sort((a, b) => a.score - b.score)[0]!.id;
}

export const GCSE_KEY = "loopdeck.gcse";
