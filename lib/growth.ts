/**
 * Growth and coaching extras, all from the learner's own attempts on the phone and all pure, so they can be tested:
 * the six-axis accent profile, Oyster-style stamps, the phrase and cognate counters, the best phrase and the change
 * since day one, the trip countdown, goal presets, articulation tips, a London "street polish" for what you said to
 * London Mate, your own phrases as a lesson, and a playlist cut to fit the minutes you have.
 */
import type { Attempt, Lesson, PromptSegment, Segment, Tag } from "./types";
import { estimateRuntime } from "./studio-tools";

type A = Attempt & { tags?: Tag[] };
const DAY = 86_400_000;
const avg = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : null);

/** The six axes of a London accent, each 0–100 (higher is closer to London), or null with too few tries yet. */
export const AXES: { key: string; es: string; tags: Tag[] }[] = [
  { key: "th", es: "th", tags: ["th"] },
  { key: "t", es: "t de Londres", tags: ["glottal-t"] },
  { key: "weak", es: "vocales débiles", tags: ["schwa", "weak-form"] },
  { key: "h", es: "h", tags: ["silent-h"] },
  { key: "s", es: "s sin e", tags: ["e-before-s"] },
  { key: "rhythm", es: "ritmo", tags: ["stress", "linking"] },
];

export function accentProfile(attempts: A[], min = 3): { key: string; es: string; score: number | null }[] {
  return AXES.map((ax) => {
    const xs = attempts.filter((a) => (a.tags || []).some((t) => ax.tags.includes(t)) || a.flags.some((f) => ax.tags.includes(f.tag)));
    if (xs.length < min) return { key: ax.key, es: ax.es, score: null };
    if (ax.key === "rhythm") {
      const r = avg(xs.map((a) => a.scores.rhythm ?? a.scores.flow));
      return { key: ax.key, es: ax.es, score: r };
    }
    const clean = xs.filter((a) => !a.flags.some((f) => ax.tags.includes(f.tag))).length;
    return { key: ax.key, es: ax.es, score: Math.round((clean / xs.length) * 100) };
  });
}

/** One stamp per lesson finished (three or more scored answers, averaging 60+), with its Tube-style zone. */
export function stamps(attempts: A[], lessons: Lesson[]): { id: string; titleEs: string; zone: string; at: string }[] {
  const by = new Map<string, A[]>();
  for (const a of attempts) if (a.engine !== "self") by.set(a.lessonId, [...(by.get(a.lessonId) || []), a]);
  const out: { id: string; titleEs: string; zone: string; at: string }[] = [];
  for (const l of lessons) {
    const xs = by.get(l.id) || [];
    if (xs.length < 3 || (avg(xs.map((a) => a.scores.overall)) ?? 0) < 60) continue;
    const zone = !l.track || l.track === "core" ? `Zona ${Math.min(6, Math.ceil(l.module / 2))}` : l.track === "lab" ? "Lab" : l.track === "pack" ? "Londres" : l.track === "rescue" ? "Rescate" : "Extra";
    out.push({ id: l.id, titleEs: l.titleEs, zone, at: xs[0]!.at.slice(0, 10) });
  }
  return out.sort((a, b) => a.at.localeCompare(b.at));
}

/** Phrases you can say (best answer 80+), and how many of them are Spanish look-alikes you now say the English way. */
export function counters(attempts: A[], pass = 80): { phrases: number; cognates: number } {
  const best = new Map<string, { score: number; cognate: boolean }>();
  for (const a of attempts) {
    if (a.kind && a.kind !== "prompt") continue;
    const k = `${a.lessonId}|${a.segmentId.replace(/\.\d+$/, "")}`;
    const prev = best.get(k);
    const cognate = (a.tags || []).includes("cognate");
    if (!prev || a.scores.overall > prev.score) best.set(k, { score: a.scores.overall, cognate: cognate || !!prev?.cognate });
  }
  const ok = [...best.values()].filter((x) => x.score >= pass);
  return { phrases: ok.length, cognates: ok.filter((x) => x.cognate).length };
}

/** Your best line of the last 30 days, and how your average now (last 7 days) compares with your first day. */
export function highlights(attempts: A[], now = new Date()): { best: { target: string; score: number } | null; dayOne: number | null; now: number | null; delta: number | null } {
  const scored = attempts.filter((a) => a.engine !== "self" && a.target);
  const recent = scored.filter((a) => now.getTime() - new Date(a.at).getTime() < 30 * DAY && a.target.split(" ").length >= 3);
  const top = [...recent].sort((a, b) => b.scores.overall - a.scores.overall)[0];
  const first = scored[0]?.at.slice(0, 10);
  const dayOne = first ? avg(scored.filter((a) => a.at.slice(0, 10) === first).map((a) => a.scores.overall)) : null;
  const week = avg(scored.filter((a) => now.getTime() - new Date(a.at).getTime() < 7 * DAY && a.at.slice(0, 10) !== first).map((a) => a.scores.overall));
  return { best: top ? { target: top.target, score: top.scores.overall } : null, dayOne, now: week, delta: dayOne !== null && week !== null ? week - dayOne : null };
}

/** Whole days from now until a date (YYYY-MM-DD), or null if there is none or it has passed. */
export function daysUntil(date: string | undefined, now = new Date()): number | null {
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const d = Math.ceil((new Date(`${date}T00:00:00`).getTime() - now.getTime()) / DAY);
  return d >= 0 ? d : null;
}

/** Goal presets, most chosen first. The pass marks are Loop Deck's suggestions, to change at will. */
export const GOAL_PRESETS: { name: string; pass: number; es: string }[] = [
  { name: "mi viaje a Londres", pass: 70, es: "Viaje" },
  { name: "vivir en Londres", pass: 75, es: "Mudanza" },
  { name: "mi entrevista de trabajo", pass: 80, es: "Entrevista" },
  { name: "mi prueba o examen", pass: 80, es: "Prueba o examen" },
  { name: "hablar con más soltura", pass: 75, es: "Soltura" },
];

/** One physical tip for the sounds Spanish speakers mix: b and v, sh and ch. From the habit, or the words missed. */
export function articulationTip(tags: Tag[], missed: string[]): string | null {
  const w = missed.map((x) => x.toLowerCase());
  if (tags.includes("b-v") || w.some((x) => /^v|v[aeiou]/.test(x))) return "La v: los dientes de arriba tocan el labio de abajo y vibra (vvv). La b: los dos labios juntos. En inglés son dos sonidos distintos.";
  if (w.some((x) => /sh/.test(x))) return "La sh (she, shop): labios hacia fuera, como pidiendo silencio, y aire continuo: shhh. Sin golpe.";
  if (w.some((x) => /ch|tch/.test(x))) return "La ch (cheers, chips): un golpe corto, t + sh. Como la ch española, pero con los labios hacia fuera.";
  return null;
}

/**
 * Street polish: what you said to London Mate, as a Londoner might say it. Only swaps that are always safe in casual
 * London speech; the meaning never changes.
 */
const POLISH: [RegExp, string][] = [
  // "going to" + a verb only: not "going to the shops", "going to London" or "going to work".
  [/\b([Gg])oing to(?=\s+(?!(?:the|a|an|my|your|his|her|our|their|this|that|work|school|bed|church|class|uni|town)\b)[a-z])/g, "$1onna"],
  [/\bwant to\b/gi, "wanna"],
  [/\b(I|you|we|they) have (?:got )?to\b/gi, "$1've gotta"],
  [/^\s*hello\b/i, "Hiya"],
  [/\bthank you( very much)?\b/gi, "cheers"],
  [/\bvery\b/gi, "really"],
  [/\bisn't it\b/gi, "innit"],
  [/\bno problem\b/gi, "no worries"],
  [/\bI am\b/g, "I'm"],
  [/\byou are\b/gi, "you're"],
  [/\bit is\b/gi, "it's"],
  [/\bdo not\b/gi, "don't"],
  [/\bcannot\b|\bcan not\b/gi, "can't"],
  [/\bgoodbye\b/gi, "see you later"],
];
export function polishEn(text: string): string | null {
  let out = text;
  for (const [re, to] of POLISH) out = out.replace(re, to);
  return out.trim() && out !== text ? out : null;
}

/** Your own phrases (Spanish → English) as a short lesson, with the device's voice. */
export type MyPhrase = { es: string; en: string };
export function myPhrasesLesson(xs: MyPhrase[]): Lesson {
  const ok = xs.filter((x) => x.es.trim() && x.en.trim()).slice(0, 20);
  const segs: Segment[] = [{ id: "s01", kind: "say", voice: "guide", lang: "es", text: ok.length ? "Tus frases. Te digo cada una en español y tú la dices en inglés, en voz alta." : "Todavía no has añadido frases. Escribe alguna arriba y vuelve." }];
  ok.forEach((x, i) => segs.push({ id: `m${String(i + 1).padStart(2, "0")}`, kind: "prompt", es: x.es.trim(), answers: [{ text: x.en.trim().replace(/[.!?]+$/, "") }], think: Math.min(7, 2 + x.en.split(/\s+/).length * 0.4), tags: [] } as PromptSegment));
  if (ok.length > 1) segs.push({ id: "rc1", kind: "recall", count: Math.min(4, ok.length) });
  return { id: "mias", module: 0, track: "lab", title: "My own phrases", titleEs: "Mis frases", goalEs: "Las frases que tú necesitas, practicadas como una lección.", minutes: Math.max(2, Math.round(ok.length * 0.5)), segments: segs };
}

/**
 * A playlist for the minutes you have: phrases due in recall, then your weakest habit's prompts from across the
 * course, then a fast line to decode, cut to fit (by the studio's running-time estimate).
 */
export function playlist(minutes: number, due: { lessonId: string; prompt: PromptSegment }[], weak: Tag | null, lessons: Lesson[]): Lesson {
  const budget = minutes * 60;
  const segs: Segment[] = [{ id: "i1", kind: "say", voice: "guide", lang: "es", text: `Tu lista de ${minutes} minutos: lo que toca repasar, tu sonido más flojo y un poco de oído. Auriculares, y adelante.` }];
  const lesson = (): Lesson => ({ id: `play-${minutes}`, module: 0, track: "lab", title: `${minutes}-minute playlist`, titleEs: `Lista de ${minutes} minutos`, goalEs: "Repaso, tu sonido más flojo y oído, a tu medida.", minutes, segments: segs });
  const tryAdd = (s: Segment) => {
    segs.push(s);
    if (estimateRuntime(lesson()) > budget) {
      segs.pop();
      return false;
    }
    return true;
  };
  const seen = new Set<string>();
  const clip = (id: string) => id.slice(0, 30);
  for (const d of due) {
    const id = clip(`rc.${d.lessonId}.${d.prompt.id}`);
    if (seen.has(id)) continue;
    seen.add(id);
    if (!tryAdd({ ...d.prompt, id, grow: undefined, twist: undefined })) break;
  }
  if (weak)
    for (const l of lessons)
      for (const s of l.segments)
        if (s.kind === "prompt" && s.tags.includes(weak)) {
          const id = clip(`${l.id}.${s.id}`);
          if (seen.has(id)) continue;
          seen.add(id);
          if (!tryAdd({ ...s, id, grow: undefined, twist: undefined, mistake: undefined })) break;
        }
  const ear = lessons.flatMap((l) => l.segments.filter((s) => s.kind === "decode").map((s) => ({ ...s, id: clip(`${l.id}.${s.id}`) })));
  for (const e of ear.slice(0, 6)) if (!seen.has(e.id)) tryAdd(e);
  segs.push({ id: "i2", kind: "say", voice: "guide", lang: "es", text: "Fin de tu lista. Buen trabajo." });
  return lesson();
}
