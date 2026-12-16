/**
 * The coach that remembers, on the phone, with no account: why a phrase was missed, a warm-up built from the learner's
 * own weak spots, one thing to carry into the day, a physical reset before the sound that keeps tripping them, and a
 * thinking pause that adapts to how long they really need.
 */
import type { Attempt, Lesson, PromptSegment, Tag } from "./types";
import { weakestSounds } from "./score";

type A = Attempt & { tags?: Tag[] };

export type MissReason = "fast" | "habit" | "rhythm" | "meaning";
export const MISS_ES: Record<MissReason, { title: string; tip: string }> = {
  fast: { title: "Habla rápida de Londres", tip: "Las palabras se juntan o se encogen (gonna, ge' a). Escucha primero la palabra fuerte; las pequeñas vienen solas." },
  habit: { title: "Costumbre del español", tip: "Lo dijiste como en español (la edad, la e delante de la s, la -s). Es un hábito, no falta de nivel: se corrige repitiendo." },
  rhythm: { title: "Ritmo y tiempo", tip: "Las palabras estaban, pero con pausas o todas iguales. Aprieta las pequeñas y golpea las grandes." },
  meaning: { title: "Palabras o significado", tip: "Faltaron palabras clave. Vuelve a escuchar el modelo y repítelo entero en voz alta." },
};

const REDUCTIONS: Tag[] = ["gonna", "wanna", "glottal-t", "linking", "schwa"];

/** Why an attempt went wrong, in one bucket (null when it didn't). */
export function whyMissed(a: Pick<Attempt, "scores" | "flags" | "kind" | "words"> & { tags?: Tag[] }): MissReason | null {
  if (a.scores.overall >= 75) return null;
  if (a.flags.some((f) => f.tag !== "gonna" && f.tag !== "wanna")) return "habit";
  const listening = a.kind === "decode" || a.kind === "peel" || a.kind === "pair";
  if (listening && (a.tags || []).some((t) => REDUCTIONS.includes(t))) return "fast";
  if (a.scores.completeness < 60) return listening ? "fast" : "meaning";
  if (a.scores.flow < 55 || (a.scores.rhythm !== null && a.scores.rhythm < 55)) return "rhythm";
  return listening ? "fast" : "meaning";
}

/** How the misses split, over the last `n` attempts. */
export function missSummary(attempts: A[], n = 60): { reason: MissReason; count: number }[] {
  const c = new Map<MissReason, number>();
  for (const a of attempts.slice(-n)) {
    const r = whyMissed(a);
    if (r) c.set(r, (c.get(r) || 0) + 1);
  }
  return [...c.entries()].map(([reason, count]) => ({ reason, count })).sort((x, y) => y.count - x.count);
}

const DAY = 86_400_000;

/**
 * A warm-up of up to `n` prompts from earlier lessons: ones that carry the learner's weakest sound, favouring phrases
 * not said aloud for 3 days or more, then ones scored low. Ids are prefixed with their lesson so stems and scores
 * never clash. Empty on the first lessons or with no history.
 */
export function warmUp(attempts: A[], lessons: Lesson[], current: Lesson, now = new Date(), n = 3): PromptSegment[] {
  if (!attempts.length || (current.track && current.track !== "core") || current.module <= 1) return [];
  const top = weakestSounds(attempts, 2).map((w) => w.tag);
  if (!top.length) return [];
  const last = new Map<string, A>();
  for (const a of attempts) last.set(`${a.lessonId}.${a.segmentId}`, a);
  const pool: { p: PromptSegment; rank: number }[] = [];
  for (const l of lessons) {
    if ((l.track && l.track !== "core") || l.module >= current.module) continue;
    for (const s of l.segments) {
      if (s.kind !== "prompt" || !s.tags.some((t) => top.includes(t))) continue;
      const prev = last.get(`${l.id}.${s.id}`);
      const stale = !prev || now.getTime() - new Date(prev.at).getTime() >= 3 * DAY;
      if (!stale) continue;
      const rank = (prev ? 0 : 1) + (prev && prev.scores.overall < 75 ? -2 : 0) + (s.tags.includes(top[0]!) ? -1 : 0);
      pool.push({ p: { ...s, id: `${l.id}.${s.id}`, grow: undefined, mistake: undefined }, rank });
    }
  }
  return pool.sort((a, b) => a.rank - b.rank).slice(0, n).map((x) => x.p);
}

/** The one thing to listen for today, by sound. */
export const CARRY_ES: Record<Tag, string> = {
  schwa: "Hoy, cuando oigas inglés, fíjate en las palabras pequeñas (a, of, to): casi no se oyen.",
  gonna: "Hoy, caza cada «gonna» que oigas: en series, en la calle, en un pódcast.",
  wanna: "Hoy, fíjate en cuántas veces oyes «wanna» en lugar de «want to».",
  "glottal-t": "Hoy, fíjate en si la «t» final se corta suave en vez de sonar seca: wa'er, ge' a.",
  "silent-h": "Hoy, escucha la h de «have», «help», «here»: solo un poco de aire, nunca una j.",
  "e-before-s": "Hoy, cuando digas una palabra con s- (speak, street, Spain), empieza directo en la s.",
  "final-s": "Hoy, escucha la -s de «she works», «it's»: pequeña, pero siempre está.",
  "final-consonant": "Hoy, fíjate en cómo terminan las palabras en inglés: la última consonante se oye.",
  th: "Hoy, cada vez que oigas «think», «thanks» o «three», mira la lengua de quien habla: entre los dientes.",
  linking: "Hoy, escucha cómo una palabra que acaba en consonante se pega a la siguiente: «get a» suena «ge-ta».",
  stress: "Hoy, escucha solo las palabras fuertes de una frase: con ellas ya entiendes casi todo.",
  "dark-l": "Hoy, escucha la l final de «feel», «milk», «well»: oscura, con la lengua atrás.",
  diphthong: "Hoy, escucha las vocales que se deslizan: «no» suena «nəʊ», «day» suena «deɪ».",
  age: "Hoy, cuando alguien diga su edad en inglés, fíjate: «I'm 30», nunca «I have».",
  cognate: "Hoy, busca palabras que se parecen al español (-tion, -ty, -ly) y escucha dónde va la fuerza.",
  tense: "Hoy, escucha «I've been», «I've seen»: algo que pasó sin decir cuándo.",
  polite: "Hoy, escucha cuántas veces un británico dice «just», «could you» o «sorry» al pedir algo.",
  "false-friend": "Hoy, antes de decir «actually» o «sensible», pregúntate si significa lo que crees.",
  "silent-letter": "Hoy, fíjate en palabras como «Wednesday» o «island»: hay letras que nadie pronuncia.",
  "b-v": "Hoy, escucha la v de «very» y «love»: los dientes de arriba tocan el labio de abajo, y vibra.",
  "weak-form": "Hoy, escucha «to», «for» y «can» en medio de una frase: casi desaparecen.",
};

/** A body-and-breath reset before a sound, not a spelling rule. */
export const RESET_ES: Partial<Record<Tag, string>> = {
  th: "Antes de empezar: saca un poco la punta de la lengua entre los dientes y sopla suave. Así vive la th.",
  "dark-l": "Antes: deja caer la mandíbula y lleva la lengua hacia atrás, como si fueras a decir «u». Esa es la l de Londres.",
  diphthong: "Antes: suelta la mandíbula. Estas vocales se deslizan, la boca se mueve mientras suenan.",
  "glottal-t": "Antes: di «uh-oh». Ese corte en la garganta es la t de Londres. Sin soltar aire.",
  "silent-h": "Antes: pon la mano delante de la boca y empaña un cristal imaginario. Esa es la h: solo aire.",
  schwa: "Antes: relaja toda la cara, como si suspiraras. Las palabras pequeñas suenan así, flojas.",
  "e-before-s": "Antes: sisea una s larga, ssss, y sin parar entra en la palabra. Nada de e delante.",
  stress: "Antes: da tres palmadas suaves con la voz: TA-ta-TA. Las fuertes, en las palmadas.",
  "b-v": "Antes: muerde suave el labio de abajo con los dientes de arriba y di «vvvv», que vibre. Para la b, junta los dos labios.",
};

/** Thinking time that fits the learner: the voice coming in late means more time; always instantly, a little less. */
export function adaptPace(latencies: number[], windows: number[], factor: number): number {
  const xs = latencies.slice(-6).map((l, i) => l / Math.max(1, windows.slice(-6)[i] || 1));
  if (xs.length < 4) return factor;
  const avg = xs.reduce((a, b) => a + b, 0) / xs.length;
  const next = avg > 0.75 ? factor * 1.15 : avg < 0.25 ? factor * 0.92 : factor;
  return Math.round(Math.max(0.8, Math.min(1.6, next)) * 100) / 100;
}

/** The 60-second ear primer: three London reductions, full form then as said, a different three each day. */
export const PRIMER: [string, string][] = [
  ["want to", "wanna"],
  ["going to", "gonna"],
  ["got to", "gotta"],
  ["what are you", "whatcha"],
  ["do you want to", "d'you wanna"],
  ["give me", "gimme"],
  ["let me", "lemme"],
  ["I don't know", "dunno"],
  ["isn't it", "innit"],
  ["did you", "didja"],
];
export function primerFor(day: Date): [string, string][] {
  const d = Math.floor(day.getTime() / 86_400_000);
  return [0, 1, 2].map((k) => PRIMER[(d * 3 + k) % PRIMER.length]!);
}

/** Back after five days or more away: time for a rust-shaker before new material. */
export function daysAway(attempts: { at: string }[], now = new Date()): number {
  if (!attempts.length) return 0;
  const last = attempts.reduce((m, a) => (a.at > m ? a.at : m), attempts[0]!.at);
  return Math.floor((now.getTime() - new Date(last).getTime()) / 86_400_000);
}

/**
 * Before a street simulation (modules 4, 8, 12): the lines from the three modules before it whose latest score is under
 * 75%, up to four, for a two-minute tune-up.
 */
export function tuneUp(attempts: (Attempt & { tags?: Tag[] })[], lessons: Lesson[], sim: Lesson, n = 4): PromptSegment[] {
  if (![4, 8, 12].includes(sim.module) || (sim.track && sim.track !== "core")) return [];
  const before = lessons.filter((l) => (!l.track || l.track === "core") && l.module < sim.module && l.module >= sim.module - 3);
  const last = new Map<string, number>();
  for (const a of attempts) last.set(`${a.lessonId}.${a.segmentId}`, a.scores.overall);
  return before
    .flatMap((l) => l.segments.filter((s): s is PromptSegment => s.kind === "prompt" && (last.get(`${l.id}.${s.id}`) ?? 100) < 75).map((s) => ({ ...s, id: `${l.id}.${s.id}`, grow: undefined, mistake: undefined, mistakes: undefined })))
    .slice(0, n);
}

/** Every line, across the modules opened so far, that trains one sound: the 90-second drill for that habit. */
export function drillAcross(tag: Tag, lessons: Lesson[], upTo: number, n = 8): PromptSegment[] {
  return lessons
    .filter((l) => (!l.track || l.track === "core") && l.module <= upTo)
    .flatMap((l) => l.segments.filter((s): s is PromptSegment => s.kind === "prompt" && s.tags.includes(tag)).map((s) => ({ ...s, id: `${l.id}.${s.id}`, grow: undefined, mistakes: undefined })))
    .slice(0, n);
}

/** Habits each Spanish to watch for from the start, before there is any history (the interference predictor). */
export const DIALECT_WATCH: Record<"neutral" | "rioplatense" | "andean" | "caribbean" | "spain", Tag> = {
  neutral: "e-before-s",
  rioplatense: "diphthong",
  andean: "e-before-s",
  caribbean: "final-s",
  spain: "schwa",
};

/** Tired: after 18 minutes, the last four answers average 15 points under the first four. */
export function tired(scores: { at: number; score: number }[], startedAt: number, now = Date.now()): boolean {
  if (now - startedAt < 18 * 60_000 || scores.length < 8) return false;
  const avg = (xs: { score: number }[]) => xs.reduce((s, x) => s + x.score, 0) / xs.length;
  return avg(scores.slice(0, 4)) - avg(scores.slice(-4)) >= 15;
}
