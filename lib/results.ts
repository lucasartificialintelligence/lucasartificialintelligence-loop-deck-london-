/**
 * Where a learner stands, worked out on the phone from their own attempts:
 *
 *   meters     speaking and clarity, London rhythm and flow, ear-decode (listening), Spanish-habit control
 *   modules    for each of the twelve: the latest score on each line, and how far from the 75% pass
 *   goal       the learner's own goal (an entrance test, an interview, "B1"), with the pass mark they choose: a readiness
 *              index against it, the points left and a rough number of sessions. Loop Deck's estimate, never an
 *              official result: the app says so wherever it shows it.
 *   trend      week by week (last 4) and month by month (last 3)
 *   slides     the six-slide "Where I stand and what's next" deck, and the same in spoken form for the Guide
 */
import type { Attempt, Lesson, PromptSegment, Tag } from "./types";
import { readiness } from "./placement";
import { weakestSounds } from "./score";
import { CALIBRATION } from "./calibration";

type A = Attempt & { tags?: Tag[] };
/** The learner's goal: a name, the pass mark they set, and optionally the date (a trip, an interview). */
export type Goal = { name: string; pass: number; date?: string };
export const DEFAULT_GOAL: Goal = { name: "mi objetivo", pass: CALIBRATION.goalPass };
export const MODULE_PASS = CALIBRATION.modulePass;

const avg = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : null);
const LISTEN: NonNullable<Attempt["kind"]>[] = ["decode", "peel", "pair", "tap-ear"];
export const isListening = (a: A) => !!a.kind && LISTEN.includes(a.kind);

export type Meters = { speaking: number | null; rhythm: number | null; ear: number | null; habits: number | null };

export function meters(attempts: A[]): Meters {
  const r = readiness(attempts);
  const spoken = attempts.filter((a) => a.engine === "device" && !isListening(a) && a.kind !== "tap");
  const ear = attempts.filter(isListening).map((a) => a.scores.overall);
  return { speaking: spoken.length >= 3 ? avg(spoken.map((a) => a.scores.accuracy)) : null, rhythm: r.rhythmFlow, ear: ear.length >= 3 ? avg(ear) : null, habits: r.habits };
}

/** The readiness index: the meters weighted (lib/calibration.ts: speaking 35%, listening 30%, rhythm 15%, habits 20%), over the meters there are numbers for. */
export function readinessIndex(m: Meters): number | null {
  const w0 = CALIBRATION.weights;
  const parts: [number | null, number][] = [
    [m.speaking, w0.speaking],
    [m.ear, w0.ear],
    [m.rhythm, w0.rhythm],
    [m.habits, w0.habits],
  ];
  const have = parts.filter((p): p is [number, number] => p[0] !== null);
  if (have.length < 2) return null;
  const w = have.reduce((s, p) => s + p[1], 0);
  return Math.round(have.reduce((s, p) => s + p[0] * p[1], 0) / w);
}

export type ModuleRow = { module: number; id: string; title: string; titleEs: string; score: number | null; lines: number; pointsAway: number; status: "passed" | "going" | "next" | "not-started" };

/** Each core module: the latest attempt at each line (first go of a street turn), averaged; passed at 75% over 3+ lines. */
export function moduleRows(attempts: A[], core: Lesson[]): ModuleRow[] {
  let nextGiven = false;
  const rows = core.map((l) => {
    const latest = new Map<string, A>();
    for (const a of attempts) if (a.lessonId === l.id && a.kind !== "street-retry" && a.engine !== "self") latest.set(a.segmentId, a);
    const scores = [...latest.values()].map((a) => a.scores.overall);
    const score = avg(scores);
    const passed = scores.length >= 3 && (score ?? 0) >= MODULE_PASS;
    return { module: l.module, id: l.id, title: l.title, titleEs: l.titleEs, score, lines: scores.length, pointsAway: passed ? 0 : Math.max(0, MODULE_PASS - (score ?? 0)), status: (passed ? "passed" : scores.length ? "going" : "not-started") as ModuleRow["status"] };
  });
  // "Up next": the first module not passed, after the last one started.
  const lastStarted = rows.reduce((k, r, i) => (r.status !== "not-started" ? i : k), -1);
  for (let i = 0; i < rows.length; i++) {
    if (!nextGiven && i > lastStarted && rows[i]!.status === "not-started") {
      rows[i]!.status = "next";
      nextGiven = true;
    }
  }
  return rows;
}

/** Monday of the attempt's week, as YYYY-MM-DD (the trend's buckets). */
export function weekOf(d: Date): string {
  const x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  x.setUTCDate(x.getUTCDate() - ((x.getUTCDay() + 6) % 7));
  return x.toISOString().slice(0, 10);
}

export function trend(attempts: A[], now = new Date()): { weeks: { label: string; score: number | null }[]; months: { label: string; score: number | null }[] } {
  const scored = attempts.filter((a) => a.engine === "device");
  const weeks = [3, 2, 1, 0].map((k) => {
    const start = weekOf(new Date(now.getTime() - k * 7 * 86_400_000));
    return { label: start, score: avg(scored.filter((a) => weekOf(new Date(a.at)) === start).map((a) => a.scores.overall)) };
  });
  const months = [2, 1, 0].map((k) => {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - k, 1));
    const key = d.toISOString().slice(0, 7);
    return { label: key, score: avg(scored.filter((a) => a.at.slice(0, 7) === key).map((a) => a.scores.overall)) };
  });
  return { weeks, months };
}

/** The lab that trains a sound best. */
export const LAB_FOR: Partial<Record<Tag, string>> = {
  "glottal-t": "lab-cuts",
  gonna: "lab-gonna",
  wanna: "lab-gonna",
  "silent-h": "lab-h",
  "dark-l": "lab-l",
  diphthong: "lab-l",
  linking: "lab-street",
  schwa: "lab-schwa",
  stress: "lab-schwa",
  th: "lab-th",
  cognate: "lab-th",
  age: "lab-traps",
  "e-before-s": "lab-traps",
  "final-s": "lab-traps",
  "final-consonant": "lab-glottal",
  tense: "lab-tenses",
  polite: "lab-soft",
  "false-friend": "lab-false-friends",
  "silent-letter": "lab-silent",
  "b-v": "boss-bv",
  "weak-form": "lab-weak",
};

const METER_ES = { speaking: "hablar con claridad", rhythm: "ritmo y fluidez de Londres", ear: "entender el inglés rápido", habits: "controlar los hábitos del español" } as const;

export type Results = {
  meters: Meters;
  index: number | null;
  goal: Goal;
  pointsLeft: number | null;
  sessions: number | null;
  modules: ModuleRow[];
  passedCount: number;
  weakTags: Tag[];
  priority: (keyof Meters)[];
  trend: ReturnType<typeof trend>;
  actions: { es: string; href: string }[];
};

/**
 * The whole picture. Sessions to the goal: from the weekly trend when it is rising (points a week, at three sessions a
 * week), otherwise about one session for every 4 points. Rough, and said to be rough.
 */
export function results(attempts: A[], core: Lesson[], goal: Goal = DEFAULT_GOAL, now = new Date()): Results {
  const m = meters(attempts);
  const index = readinessIndex(m);
  const modules = moduleRows(attempts, core);
  const t = trend(attempts, now);
  const pointsLeft = index === null ? null : Math.max(0, goal.pass - index);
  const ws = t.weeks.map((w) => w.score).filter((x): x is number => x !== null);
  const perWeek = ws.length >= 2 ? (ws[ws.length - 1]! - ws[0]!) / (ws.length - 1) : 0;
  const sessions = pointsLeft === null ? null : pointsLeft === 0 ? 0 : perWeek > 0.5 ? Math.max(1, Math.ceil((pointsLeft / perWeek) * 3)) : Math.max(1, Math.ceil(pointsLeft / 4));
  const priority = (Object.keys(m) as (keyof Meters)[]).filter((k) => m[k] !== null && m[k]! < goal.pass).sort((a, b) => m[a]! - m[b]!);
  const weakTags = weakestSounds(attempts, 3).map((w) => w.tag);
  const actions: Results["actions"] = [];
  for (const r of modules.filter((x) => x.status !== "passed").slice(0, 2)) actions.push({ es: r.status === "going" ? `Termina el módulo ${r.module} (${r.titleEs}): te faltan ${r.pointsAway} puntos.` : `Empieza el módulo ${r.module}: ${r.titleEs}.`, href: `/lesson/${r.id}` });
  const lab = weakTags.map((t) => LAB_FOR[t]).find(Boolean);
  if (lab) actions.push({ es: `Haz el laboratorio de 5 minutos para tu sonido más flojo.`, href: `/lesson/${lab}` });
  if (m.ear !== null && m.ear < goal.pass) actions.push({ es: "Haz «¿Qué acaba de decir?» para subir tu oído.", href: "/lesson/lab-decode" });
  return { meters: m, index, goal, pointsLeft, sessions, modules, passedCount: modules.filter((x) => x.status === "passed").length, weakTags, priority, trend: t, actions: actions.slice(0, 4) };
}

export type Slide = { title: string; big: string; lines: string[] };

const pc = (x: number | null) => (x === null ? "—" : `${x}%`);

/** The six slides: snapshot, breakdown, modules, the goal, next level, this week's audio plan. */
export function slides(r: Results, tagEs: (t: Tag) => string): Slide[] {
  const m = r.meters;
  const going = r.modules.filter((x) => x.status !== "not-started");
  return [
    { title: "Mi foto de hoy", big: pc(r.index), lines: [r.index === null ? "Haz unas cuantas lecciones para tener tu primera foto." : "Preparación general (estimación de Loop Deck).", r.weakTags[0] ? `Lo que más te frena ahora: ${tagEs(r.weakTags[0])}.` : "Ningún hábito te frena de momento."] },
    { title: "Mis cuatro marcadores", big: `${pc(m.speaking)} · ${pc(m.ear)}`, lines: [`Hablar con claridad: ${pc(m.speaking)}`, `Ritmo y fluidez: ${pc(m.rhythm)}`, `Entender inglés rápido: ${pc(m.ear)}`, `Control de hábitos: ${pc(m.habits)}`] },
    { title: "Cuánto me falta para aprobar cada módulo", big: `${r.passedCount}/12`, lines: (going.length ? going : r.modules.slice(0, 1)).slice(0, 6).map((x) => (x.status === "passed" ? `Módulo ${x.module}: aprobado (${pc(x.score)})` : x.status === "going" ? `Módulo ${x.module}: ${pc(x.score)}, a ${x.pointsAway} puntos del ${MODULE_PASS}%` : `Módulo ${x.module}: sin empezar`)) },
    { title: `Cuánto me falta para ${r.goal.name}`, big: r.pointsLeft === null ? "—" : r.pointsLeft === 0 ? "¡Listo!" : `−${r.pointsLeft}`, lines: [`Mi preparación: ${pc(r.index)} · Mi objetivo: ${r.goal.pass}%`, r.sessions === null ? "Todavía no hay datos suficientes." : r.sessions === 0 ? "Ya llegas a tu objetivo." : `Unas ${r.sessions} sesiones más, más o menos.`, "Es una estimación de Loop Deck con tus respuestas, no una nota oficial de ningún examen."] },
    { title: "Qué hacer para subir de nivel", big: r.priority[0] ? METER_ES[r.priority[0]] : "Mantener el ritmo", lines: r.actions.length ? r.actions.map((a) => a.es) : ["Sigue con el siguiente módulo y repite una simulación a 1.15×."] },
    { title: "Mi plan de audio esta semana", big: "Sin apuntes", lines: ["Lunes, miércoles y viernes: una lección (15–20 min) con los auriculares.", r.weakTags[0] && LAB_FOR[r.weakTags[0]] ? `Martes y jueves: el laboratorio de 5 minutos de ${tagEs(r.weakTags[0])}.` : "Martes y jueves: un laboratorio de 5 minutos.", "Domingo: la prueba semanal, para ver cuánto has subido."] },
  ];
}

/** The same picture, spoken by the Guide: nothing to read. Ends with one prompt on the weakest sound. */
export function spokenBriefing(r: Results, tagEs: (t: Tag) => string, practice: PromptSegment | null, extra?: { best?: { target: string; score: number } | null; delta?: number | null; daysLeft?: number | null }): Lesson {
  const m = r.meters;
  const next = r.modules.find((x) => x.status !== "passed");
  const say = (id: string, text: string) => ({ id, kind: "say" as const, voice: "guide" as const, lang: "es" as const, text });
  const lines = [
    say("b1", r.index === null ? "Todavía no tengo suficientes respuestas tuyas para darte una foto completa. Haz unas cuantas lecciones y vuelve." : `Escucha dónde estás ahora mismo. Tu preparación general es de un ${r.index} por ciento. Hablando con claridad, ${pc(m.speaking).replace("%", " por ciento")}; entendiendo inglés rápido, ${pc(m.ear).replace("%", " por ciento")}; ritmo y fluidez, ${pc(m.rhythm).replace("%", " por ciento")}; y control de hábitos, ${pc(m.habits).replace("%", " por ciento")}.`.replace(/—/g, "sin datos todavía")),
    say("b2", `Llevas ${r.passedCount} de doce módulos aprobados. ${next ? (next.status === "going" ? `El siguiente es el módulo ${next.module}, ${next.titleEs}: llevas un ${next.score} por ciento y te faltan ${next.pointsAway} puntos.` : `El siguiente es el módulo ${next.module}, ${next.titleEs}.`) : "Has aprobado todos. Ahora toca soltura en la calle."}`),
  ];
  // Something to be proud of: the best line lately, and how far you've come since day one.
  const proud: string[] = [];
  if (extra?.best) proud.push(`Tu mejor frase de este mes: «${extra.best.target}», con un ${extra.best.score} por ciento.`);
  if (extra?.delta !== null && extra?.delta !== undefined && extra.delta > 0) proud.push(`Desde tu primer día has subido ${extra.delta} puntos de media.`);
  if (proud.length) lines.push(say("b2b", proud.join(" ")));
  if (extra?.daysLeft !== null && extra?.daysLeft !== undefined) lines.push(say("b2c", extra.daysLeft === 0 ? `Hoy es el día de ${r.goal.name}. Mucha suerte.` : `Faltan ${extra.daysLeft} días para ${r.goal.name}.`));
  if (r.pointsLeft !== null) lines.push(say("b3", r.pointsLeft === 0 ? `Para ${r.goal.name}, ya llegas al ${r.goal.pass} por ciento que te pusiste.` : `Para ${r.goal.name} te pusiste un ${r.goal.pass} por ciento. Estás en un ${r.index}, así que te faltan ${r.pointsLeft} puntos: unas ${r.sessions} sesiones. Es una estimación mía, no una nota oficial.`));
  if (r.weakTags[0]) lines.push(say("b4", `¿Qué es lo que más te frena ahora? ${tagEs(r.weakTags[0])}${r.weakTags[1] ? ` y ${tagEs(r.weakTags[1])}` : ""}. Vamos a trabajarlo ahora mismo, hablando, sin escribir nada.`));
  const segs: Lesson["segments"] = [...lines];
  if (practice) segs.push({ ...practice, id: `x-${practice.id}`.slice(0, 30), grow: undefined, twist: undefined });
  segs.push(say("b5", r.actions[0] ? `Lo siguiente: ${r.actions[0].es}` : "Lo siguiente: sigue con tu próxima lección."));
  return { id: "briefing", module: 0, track: "check", title: "Your results, spoken", titleEs: "Mis resultados, en voz alta", goalEs: "El Guide te cuenta dónde estás y qué hacer, sin que tengas que leer nada.", minutes: 3, segments: segs };
}

/**
 * Three buckets for "what to work on", so nobody drowns:
 *   pronunciation and rhythm   the sounds and timing (glottal t, th, h, e before s, schwa, stress…) and the rhythm meter
 *   memory and recall          the phrases that slipped when asked cold: what's due in recall, and the lapses
 *   grammar and sentences      Spanish structure creeping in (I have 26 years, the -s, the tenses, gonna / have to)
 */
const PRON: Tag[] = ["glottal-t", "th", "silent-h", "e-before-s", "schwa", "stress", "dark-l", "diphthong", "linking", "final-consonant", "silent-letter", "b-v", "weak-form"];
const GRAMMAR: Tag[] = ["age", "final-s", "tense", "gonna", "wanna", "polite", "cognate", "false-friend"];

export type Bucket = { key: "pron" | "memory" | "grammar"; titleEs: string; items: string[]; tags: Tag[] };

export function buckets(attempts: A[], due: { prompt: PromptSegment; lapses?: number }[], tagEs: (t: Tag) => string): Bucket[] {
  const weak = weakestSounds(attempts, 8).map((w) => w.tag);
  const pron = weak.filter((t) => PRON.includes(t)).slice(0, 3);
  const gram = weak.filter((t) => GRAMMAR.includes(t)).slice(0, 3);
  const slipped = [...due].sort((a, b) => (b.lapses ?? 0) - (a.lapses ?? 0)).slice(0, 3).map((d) => `«${(d.prompt.answers.find((x) => !x.street) || d.prompt.answers[0]!).text}»`);
  return [
    { key: "pron", titleEs: "Pronunciación y ritmo", items: pron.length ? pron.map(tagEs) : ["Nada destacado: sigue así."], tags: pron },
    { key: "memory", titleEs: "Memoria y repaso", items: slipped.length ? slipped : ["Nada pendiente de repaso ahora mismo."], tags: [] },
    { key: "grammar", titleEs: "Gramática y frases", items: gram.length ? gram.map(tagEs) : ["Nada destacado: sigue así."], tags: gram },
  ];
}

/** Three concrete targets for the next session: fix one habit, close one module gap, step up the challenge. */
export function targets(r: Results, b: Bucket[], tagEs: (t: Tag) => string): { es: string; href: string }[] {
  const out: { es: string; href: string }[] = [];
  const habit = b.find((x) => x.key === "pron")!.tags[0] ?? b.find((x) => x.key === "grammar")!.tags[0] ?? r.weakTags[0];
  if (habit) out.push({ es: `Arreglar un hábito: llegar al 80% en ${tagEs(habit)}, sin pausas.`, href: `/lesson/${LAB_FOR[habit] ?? "lab-traps"}` });
  const gap = r.modules.find((x) => x.status === "going");
  if (gap) out.push({ es: `Cerrar un módulo: subir ${gap.pointsAway} puntos en el módulo ${gap.module} para llegar al ${MODULE_PASS}%.`, href: `/lesson/${gap.id}` });
  else {
    const nxt = r.modules.find((x) => x.status !== "passed");
    if (nxt) out.push({ es: `Abrir el módulo ${nxt.module}: ${nxt.titleEs}.`, href: `/lesson/${nxt.id}` });
  }
  const sim = [...r.modules].reverse().find((x) => x.status === "passed" && [4, 8, 12].includes(x.module));
  out.push(sim ? { es: `Subir el reto: repetir la simulación del módulo ${sim.module} a 1.15×, con ruido de fondo.`, href: `/lesson/${sim.id}` } : { es: "Subir el reto: el laboratorio de 5 minutos de cortes de garganta a velocidad de calle.", href: "/lesson/lab-cuts" });
  return out.slice(0, 3);
}

/** The deck with the buckets and the targets: seven slides. */
export function slidesWithTargets(r: Results, b: Bucket[], t: { es: string }[], tagEs: (t: Tag) => string): Slide[] {
  const base = slides(r, tagEs);
  const what: Slide = { title: "Qué trabajar", big: "3 áreas", lines: b.map((x) => `${x.titleEs}: ${x.items.join(", ")}`) };
  const next: Slide = { title: "Mis 3 objetivos para la próxima sesión", big: "Próxima sesión", lines: t.map((x, i) => `${i + 1}. ${x.es}`) };
  return [base[0]!, base[1]!, what, base[2]!, base[3]!, next, base[5]!];
}
