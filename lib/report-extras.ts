/**
 * The level report's "where am I, what does it mean, what next" extras (28 Dec, the owner's 30-point list): trend over
 * time, what improved, practice by skill, milestones, a felt-confidence check, and a three-step plan. All from data kept
 * on this device; nothing is sent anywhere.
 */
export type Answer = { key: string; lessonId: string; score: number; at: string };

const read = <X,>(k: string, d: X): X => {
  try {
    const v = typeof localStorage === "undefined" ? null : (JSON.parse(localStorage.getItem(k) || "null") as X);
    return v ?? d;
  } catch {
    return d;
  }
};

/** Every scored answer on this device for a course, oldest first. */
export function readAnswers(course: "en" | "es"): Answer[] {
  const out: Answer[] = [];
  if (course === "en") {
    for (const x of read<unknown[]>("loopdeck.attempts", [])) {
      const a = x as { lessonId?: string; segmentId?: string; scores?: { overall?: number }; at?: string };
      if (a?.lessonId && typeof a.scores?.overall === "number" && a.at) out.push({ key: `${a.lessonId}:${a.segmentId}`, lessonId: a.lessonId, score: a.scores.overall, at: a.at });
    }
  } else {
    for (const x of read<unknown[]>("loopdeck.es.attempts", [])) {
      const a = x as { lessonId?: string; promptId?: string; score?: number; at?: string };
      if (a?.lessonId && typeof a.score === "number" && a.at) out.push({ key: `${a.lessonId}:${a.promptId}`, lessonId: a.lessonId, score: a.score, at: a.at });
    }
  }
  return out.sort((a, b) => a.at.localeCompare(b.at));
}

const DAY = 86_400_000;
const avg = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : null);

/** This week, last week, the last 30 days and since you started: average score and how many answers. */
export function trend(answers: Answer[], now = Date.now()) {
  const within = (from: number, to: number) => answers.filter((a) => {
    const t = Date.parse(a.at);
    return t > now - from * DAY && t <= now - to * DAY;
  });
  const row = (xs: Answer[]) => ({ answers: xs.length, avg: avg(xs.map((a) => a.score)) });
  return { week: row(within(7, 0)), lastWeek: row(within(14, 7)), month: row(within(30, 0)), all: row(answers) };
}

/** Lines that got better: first try vs latest, biggest gain first (before-and-after evidence). */
export function improved(answers: Answer[], max = 3): { key: string; lessonId: string; first: number; latest: number }[] {
  const by = new Map<string, Answer[]>();
  for (const a of answers) by.set(a.key, [...(by.get(a.key) ?? []), a]);
  return [...by.entries()]
    .filter(([, xs]) => xs.length > 1)
    .map(([key, xs]) => ({ key, lessonId: xs[0]!.lessonId, first: xs[0]!.score, latest: xs[xs.length - 1]!.score }))
    .filter((x) => x.latest - x.first >= 10)
    .sort((a, b) => b.latest - b.first - (a.latest - a.first))
    .slice(0, max);
}

/** Days with at least one answer, and the current run of days in a row (today or yesterday counts as still going). */
export function practiceDays(answers: Answer[], now = Date.now()): { days: number; run: number; sinceLast: number | null } {
  const day = (t: number) => Math.floor(t / DAY);
  const set = new Set(answers.map((a) => day(Date.parse(a.at))));
  const today = day(now);
  let d = set.has(today) ? today : today - 1;
  let run = 0;
  while (set.has(d)) (run++, d--);
  const last = answers.length ? day(Date.parse(answers[answers.length - 1]!.at)) : null;
  return { days: set.size, run, sinceLast: last === null ? null : today - last };
}

export type Milestone = { id: string; icon: string; got: boolean; title: { en: string; es: string }; how: { en: string; es: string } };

/** Milestone badges beside the level badges: showing up, finishing, getting better, feeling able. */
export function milestones(answers: Answer[], lessonsDone: number, confidence: Confidence[], now = Date.now()): Milestone[] {
  const p = practiceDays(answers, now);
  const conf = confidence.length > 1 && confidence[confidence.length - 1]!.n > confidence[0]!.n;
  return [
    { id: "week", icon: "📅", got: p.days >= 7, title: { en: "Seven days of practice", es: "Siete días de práctica" }, how: { en: `${Math.min(p.days, 7)} of 7 days`, es: `${Math.min(p.days, 7)} de 7 días` } },
    { id: "hundred", icon: "💯", got: answers.length >= 100, title: { en: "100 answers said out loud", es: "100 respuestas en voz alta" }, how: { en: `${Math.min(answers.length, 100)} of 100`, es: `${Math.min(answers.length, 100)} de 100` } },
    { id: "ten", icon: "✅", got: lessonsDone >= 10, title: { en: "Ten activities finished", es: "Diez actividades terminadas" }, how: { en: `${Math.min(lessonsDone, 10)} of 10`, es: `${Math.min(lessonsDone, 10)} de 10` } },
    { id: "better", icon: "📈", got: improved(answers, 1).length > 0, title: { en: "A line you got better at", es: "Una frase que mejoraste" }, how: { en: "a line up 10 points or more", es: "una frase con 10 puntos más o más" } },
    { id: "brave", icon: "💪", got: conf, title: { en: "Feeling more able to speak", es: "Te sientes más capaz de hablar" }, how: { en: "your confidence check went up", es: "tu nivel de confianza subió" } },
  ];
}

/** "How able do you feel to speak?" 1–5, the learner's own answer, kept on this device with the date. */
export type Confidence = { at: string; n: number };
export const CONF_KEY = "loopdeck.confidence";
export const readConfidence = (): Confidence[] => {
  const xs = read<Confidence[]>(CONF_KEY, []);
  return Array.isArray(xs) ? xs.filter((x) => x && typeof x.n === "number" && x.n >= 1 && x.n <= 5 && typeof x.at === "string") : [];
};
/** Saves today's answer (one per day: a second tap the same day replaces it). Keeps the latest 60. */
export function saveConfidence(n: number, now = new Date()): Confidence[] {
  const day = now.toISOString().slice(0, 10);
  const xs = [...readConfidence().filter((x) => x.at.slice(0, 10) !== day), { at: now.toISOString(), n }].slice(-60);
  try {
    localStorage.setItem(CONF_KEY, JSON.stringify(xs));
  } catch {
    /* private mode */
  }
  return xs;
}

/** Plain-English band for the estimated level, so a level code means something. */
export function band(level: string | null, ui: "en" | "es"): string {
  const en = ui === "en";
  if (!level) return en ? "Starting out" : "Empezando";
  if (level === "A1" || level === "A2") return en ? "Developing" : "En desarrollo";
  if (level === "B1" || level === "B2") return en ? "Confident" : "Con soltura";
  return en ? "Advanced" : "Avanzado";
}

/** Skill groups from the kind of activity: what you practise in it most. */
export function skillOf(href: string): "speaking" | "listening" | "sounds" | "conversation" | "grammar" {
  const p = href.split("?")[0]!;
  if (/^\/(cine|chapters|cuentos|podcasts|leer)/.test(p)) return "listening";
  if (/^\/(sounds|alphabet)\//.test(p)) return "sounds";
  if (p.startsWith("/roleplay/") || p.startsWith("/llamada/")) return "conversation";
  if (p.startsWith("/classroom/")) return "grammar";
  return "speaking";
}
export const SKILL_NAME: Record<ReturnType<typeof skillOf>, { en: string; es: string; icon: string }> = {
  speaking: { en: "Speaking", es: "Hablar", icon: "🗣️" },
  listening: { en: "Listening", es: "Escuchar", icon: "🎧" },
  sounds: { en: "Pronunciation", es: "Pronunciación", icon: "🔤" },
  conversation: { en: "Conversation", es: "Conversación", icon: "🎬" },
  grammar: { en: "How it works", es: "Cómo funciona", icon: "👩‍🏫" },
};

/** Done / total per skill group for a set of course-map activities. */
export function bySkill(hrefs: string[], done: Set<string>) {
  const m = new Map<ReturnType<typeof skillOf>, { done: number; total: number }>();
  for (const h of hrefs) {
    const k = skillOf(h);
    const v = m.get(k) ?? { done: 0, total: 0 };
    v.total++;
    if (done.has(h)) v.done++;
    m.set(k, v);
  }
  return [...m.entries()].map(([skill, v]) => ({ skill, ...v, pct: Math.round((v.done / v.total) * 100) })).sort((a, b) => b.pct - a.pct);
}

/** Locked in vs still settling (28 Dec): a line is locked in when its last two answers were clean (85+), as in lessons. */
export function lockState(answers: Answer[], clean = 85): { locked: number; settling: number } {
  const by = new Map<string, number[]>();
  for (const a of answers) by.set(a.key, [...(by.get(a.key) ?? []), a.score]);
  let locked = 0;
  for (const xs of by.values()) if (xs.length >= 2 && xs.slice(-2).every((n) => n >= clean)) locked++;
  return { locked, settling: by.size - locked };
}

/**
 * The lines of one lesson already locked in (last two answers clean), by prompt id (28 Dec, #19: "stop learners repeating
 * phrases they've already mastered"). Lessons skip them when the learner chooses; the review still brings them back.
 */
export function lockedIn(course: "en" | "es", lessonId: string, clean = 85): Set<string> {
  const by = new Map<string, number[]>();
  for (const a of readAnswers(course)) if (a.lessonId === lessonId) by.set(a.key, [...(by.get(a.key) ?? []), a.score]);
  const out = new Set<string>();
  for (const [key, xs] of by) if (xs.length >= 2 && xs.slice(-2).every((n) => n >= clean)) out.add(key.slice(lessonId.length + 1));
  return out;
}
export const SKIP_LOCKED_KEY = "loopdeck.skipLocked";
export const readSkipLocked = () => {
  try {
    return localStorage.getItem(SKIP_LOCKED_KEY) !== "0";
  } catch {
    return true;
  }
};
export const saveSkipLocked = (v: boolean) => {
  try {
    localStorage.setItem(SKIP_LOCKED_KEY, v ? "1" : "0");
  } catch {
    /* private mode */
  }
};
