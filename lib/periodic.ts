/**
 * Weekly and monthly tests, built on the phone from what the learner has actually done. Spoken and ear-first, not a
 * grammar paper:
 *
 *   weekly   (5–7 min)  this week's lessons (their weakest lines first), 2–3 phrases from recall, a fast London line to
 *                       decode, a voicemail and one street turn
 *   monthly  (10–12 min) one line from every module started, three ear items, a voicemail, three habit traps and two street turns
 *
 * Every line keeps its lesson in its id, so stems and scores never clash with the lesson's own. Passed at 70%,
 * like the checkpoints; the delta against the last test of the same kind is shown at the end.
 */
import type { Attempt, Lesson, PromptSegment, Segment, Tag } from "./types";
import { weekOf } from "./results";
import { VOICEMAILS } from "@/content/labs3";

type A = Attempt & { tags?: Tag[] };
const DAY = 86_400_000;

/** Ids are "wk-2026-12-14" (the week's Monday) and "mo-2026-12". */
export const weekId = (now: Date) => `wk-${weekOf(now)}`;
export const monthId = (now: Date) => `mo-${now.toISOString().slice(0, 7)}`;
export const isPeriodic = (id: string) => /^(wk|mo)-/.test(id);

const pfx = (l: Lesson, s: Segment): Segment => ({ ...s, id: `${l.id}.${s.id}`.slice(0, 30) }) as Segment;
const clean = (s: Segment): Segment => (s.kind === "prompt" ? ({ ...s, grow: undefined, twist: undefined, mistake: undefined, reset: undefined } as PromptSegment) : s);

/** The lines of a lesson worth testing, weakest first (by the learner's latest score; unseen ones after). */
function weakestLines(l: Lesson, attempts: A[], kinds: Segment["kind"][]): Segment[] {
  const last = new Map<string, number>();
  for (const a of attempts) if (a.lessonId === l.id) last.set(a.segmentId, a.scores.overall);
  return l.segments.filter((s) => kinds.includes(s.kind)).sort((x, y) => (last.get(x.id) ?? 101) - (last.get(y.id) ?? 101));
}

/** Weeks since 1 Jan 2024, for taking turns through a list. */
const weekIndex = (now: Date) => Math.floor((now.getTime() - Date.UTC(2024, 0, 1)) / (7 * DAY));

const say = (id: string, text: string): Segment => ({ id, kind: "say", voice: "guide", lang: "es", text });

export function weeklyTest(attempts: A[], lessons: Lesson[], due: PromptSegment[], now = new Date()): Lesson {
  const id = weekId(now);
  const recent = new Set(attempts.filter((a) => now.getTime() - new Date(a.at).getTime() < 7 * DAY).map((a) => a.lessonId));
  const core = lessons.filter((l) => (!l.track || l.track === "core" || l.track === "grammar") && recent.has(l.id));
  const pool = core.length ? core : lessons.filter((l) => l.id === "l01" || l.id === "l02");
  const segs: Segment[] = [say("i1", "Prueba de la semana. Unos minutos, solo con la voz: lo de esta semana, un poco de repaso, oído y una escena de calle.")];
  const per = Math.max(1, Math.ceil(4 / pool.length));
  for (const l of pool) for (const s of weakestLines(l, attempts, ["prompt"]).slice(0, per)) if (segs.filter((x) => x.kind === "prompt").length < 4) segs.push(clean(pfx(l, s)));
  for (const p of due.slice(0, 3)) if (!segs.some((x) => x.id.endsWith(p.id))) segs.push(clean({ ...p, id: `rc.${p.id}`.slice(0, 30) }));
  const ear = [...pool, ...lessons].flatMap((l) => weakestLines(l, attempts, ["decode"]).map((s) => pfx(l, s)))[0];
  if (ear) segs.push(ear);
  // One voicemail a week, in turn: the phone is where ears fail first.
  const vm = VOICEMAILS[weekIndex(now) % VOICEMAILS.length];
  if (vm) segs.push({ ...vm, id: `vm.${vm.id}` });
  const streetFrom = [...pool, ...lessons.filter((l) => l.id === "c1" || l.id === "l04")].find((l) => l.segments.some((s) => s.kind === "street"));
  if (streetFrom) segs.push(pfx(streetFrom, weakestLines(streetFrom, attempts, ["street"])[0]!));
  segs.push(say("i2", "Fin de la prueba de la semana. Tu resultado y cuánto has subido, en la pantalla."));
  return { id, module: 0, track: "check", title: "Weekly check-in", titleEs: "Prueba de la semana", goalEs: "Lo que has hecho esta semana, un poco de repaso, oído y una escena de calle. Se supera con un 70%.", minutes: 6, segments: segs };
}

export function monthlyTest(attempts: A[], lessons: Lesson[], now = new Date()): Lesson {
  const id = monthId(now);
  const started = new Set(attempts.map((a) => a.lessonId));
  const core = lessons.filter((l) => (!l.track || l.track === "core") && started.has(l.id));
  const pool = core.length ? core : lessons.filter((l) => l.id === "l01");
  const segs: Segment[] = [say("i1", "Prueba del mes. Diez minutos por todo lo que has abierto: una frase de cada módulo, oído, trampas del español y dos escenas de calle.")];
  for (const l of pool.slice(0, 8)) {
    const s = weakestLines(l, attempts, ["prompt"])[0];
    if (s) segs.push(clean(pfx(l, s)));
  }
  const ears = lessons.flatMap((l) => weakestLines(l, attempts, ["decode", "pair"]).slice(0, 1).map((s) => pfx(l, s)));
  segs.push(...ears.slice(0, 3));
  const vm = VOICEMAILS[(now.getMonth() + 1) % VOICEMAILS.length];
  if (vm) segs.push({ ...vm, id: `vm.${vm.id}` });
  const traps = lessons.find((l) => l.id === "lab-traps");
  if (traps) segs.push(...weakestLines(traps, attempts, ["prompt"]).slice(0, 3).map((s) => clean(pfx(traps, s))));
  const streets = [...pool, ...lessons.filter((l) => /^(c[123]|l0[48]|l12)$/.test(l.id))].filter((l) => l.segments.some((s) => s.kind === "street"));
  for (const l of streets.slice(0, 2)) segs.push(pfx(l, weakestLines(l, attempts, ["street"])[0]!));
  segs.push(say("i2", "Fin de la prueba del mes. Mira en la pantalla cómo vas, y escucha tus resultados en Mis resultados."));
  return { id, module: 0, track: "check", title: "Monthly milestone", titleEs: "Prueba del mes", goalEs: "Un repaso de todo lo que has abierto: módulos, oído, hábitos y calle. Se supera con un 70%.", minutes: 11, segments: segs };
}

/** Past results of one kind of test, oldest first: [id, score]. */
export function history(attempts: A[], kind: "wk" | "mo"): { id: string; score: number }[] {
  const by = new Map<string, number[]>();
  for (const a of attempts) if (a.lessonId.startsWith(`${kind}-`) && a.kind !== "street-retry") by.set(a.lessonId, [...(by.get(a.lessonId) || []), a.scores.overall]);
  return [...by.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([id, xs]) => ({ id, score: Math.round(xs.reduce((s, x) => s + x, 0) / xs.length) }));
}
