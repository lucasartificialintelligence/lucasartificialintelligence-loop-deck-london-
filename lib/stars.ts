/**
 * Stars (19 Dec, the owner: "star rewards people can earn as they complete each course, and that goes into their
 * library of achievements"). One star for each thing finished, counted from what this phone already keeps: a lesson
 * answered in (three answers or more), a podcast listened to, a film watched, a classroom lesson, a karaoke song sung
 * through, a lab finished, every three Directions routes. So everything done before stars existed counts too.
 *
 * Stars are never taken away and never run out: missing a day costs nothing. Every ten is a reward. Nothing is sent
 * anywhere and there's no name on anything; it's this phone's own record, like the ticks it already shows.
 * No content imported here (it runs on every page for the "new star" note); titles live in lib/star-titles.ts.
 */
export type Course = "es" | "en";
export type Kind = "lesson" | "podcast" | "film" | "class" | "song" | "lab" | "route";
export type Star = { key: string; kind: Kind; c: Course; id: string; at: string };

export const KARAOKE_KEY = "loopdeck.karaoke";
export const SEEN_KEY = "loopdeck.stars.seen";
export const PER_REWARD = 10;
export const PER_MAP = 60;
const ROUTES_PER_STAR = 3;

const read = <T,>(k: string, fallback: T): T => {
  try {
    const v = JSON.parse(localStorage.getItem(k) ?? "null") as T | null;
    return v ?? fallback;
  } catch {
    return fallback;
  }
};
/**
 * Which course an id belongs to: every Spanish-course id starts with "es" (es_, es01, esh, esf, eslife, eslab…) or
 * carries ?c=es. 27 Dec: was /^es[_0-9h]/, which counted esf…, eslife… and the newer Spanish lessons as English.
 * No English-course id starts with "es" (tests/course-progress.test.ts checks).
 */
export const courseOf = (id: string): Course => (id.startsWith("es") || /[?&]c=es\b/.test(id) ? "es" : "en");

type Attempt = { lessonId: string; segmentId?: string; promptId?: string; at: string };

/** Pure: the stars in a set of saved records (the tests feed this directly). */
export function starsFrom(r: {
  attempts?: Attempt[];
  esAttempts?: Attempt[];
  podcasts?: Record<string, { listened?: string }>;
  films?: Record<string, { watched?: string }>;
  classroom?: Record<string, string>;
  karaoke?: Record<string, string>;
  labs?: Record<string, { at: string }>;
  dirs?: string[];
  dirsAt?: Record<string, string>;
}): Star[] {
  const out: Star[] = [];
  // Lessons: answered in three different places (the same rule as the path's ticks).
  const lessons = new Map<string, { segs: Set<string>; at: string }>();
  for (const a of [...(r.attempts ?? []), ...(r.esAttempts ?? [])]) {
    if (!a?.lessonId || a.lessonId === "review") continue;
    const seg = a.segmentId ?? a.promptId ?? "";
    const m = lessons.get(a.lessonId) ?? { segs: new Set<string>(), at: "" };
    if (!m.segs.has(seg)) {
      m.segs.add(seg);
      if (m.segs.size === 3) m.at = a.at;
    }
    lessons.set(a.lessonId, m);
  }
  for (const [id, m] of lessons) if (m.segs.size >= 3) out.push({ key: `lesson:${id}`, kind: "lesson", c: courseOf(id), id, at: m.at });
  for (const [id, p] of Object.entries(r.podcasts ?? {})) if (p?.listened) out.push({ key: `podcast:${id}`, kind: "podcast", c: courseOf(id), id, at: p.listened });
  for (const [id, p] of Object.entries(r.films ?? {})) if (p?.watched) out.push({ key: `film:${id}`, kind: "film", c: courseOf(id), id, at: p.watched });
  for (const [id, at] of Object.entries(r.classroom ?? {})) if (at) out.push({ key: `class:${id}`, kind: "class", c: courseOf(id), id, at });
  for (const [id, at] of Object.entries(r.karaoke ?? {})) if (at) out.push({ key: `song:${id}`, kind: "song", c: courseOf(id), id, at });
  for (const [id, v] of Object.entries(r.labs ?? {})) if (v?.at) out.push({ key: `lab:${id}`, kind: "lab", c: courseOf(id), id, at: v.at });
  // Directions: a star for every three routes (each one is short). They kept no dates, so they sort first.
  for (const c of ["es", "en"] as const) {
    const mine = (r.dirs ?? []).filter((k) => k.startsWith(`${c}:`));
    // Dated routes (finished since 19 Dec) in order; older ones have no date and count first.
    const dated = mine.map((k) => r.dirsAt?.[k] ?? "").sort();
    for (let k = 1; k <= Math.floor(mine.length / ROUTES_PER_STAR); k++) out.push({ key: `route:${c}:${k}`, kind: "route", c, id: String(k * ROUTES_PER_STAR), at: dated[k * ROUTES_PER_STAR - 1] ?? "" });
  }
  return out.sort((a, b) => a.at.localeCompare(b.at));
}

/** Every star on this phone, oldest first. */
export function myStars(): Star[] {
  return starsFrom({
    attempts: read("loopdeck.attempts", []),
    esAttempts: read("loopdeck.es.attempts", []),
    podcasts: read("loopdeck.podcasts", {}),
    films: read("loopdeck.films", {}),
    classroom: read("loopdeck.classroom", {}),
    karaoke: read(KARAOKE_KEY, {}),
    labs: read("loopdeck.labs", {}),
    dirs: read("loopdeck.dirs", []),
    dirsAt: read("loopdeck.dirs.at", {}),
  });
}

/** A karaoke song sung (or played) right through: the one finish that wasn't kept anywhere before. */
export function markSong(id: string): void {
  try {
    const all = read<Record<string, string>>(KARAOKE_KEY, {});
    if (!all[id]) all[id] = new Date().toISOString();
    localStorage.setItem(KARAOKE_KEY, JSON.stringify(all));
  } catch {
    /* private mode */
  }
}

/** "Time to revisit" (19 Dec): five days after you last finished or came back to something. Tapping its link counts as coming back. */
export const REVISIT_KEY = "loopdeck.stars.revisit";
export const REVISIT_DAYS = 5;
export function revisits(): Record<string, string> {
  return read<Record<string, string>>(REVISIT_KEY, {});
}
export function markRevisit(key: string): void {
  try {
    localStorage.setItem(REVISIT_KEY, JSON.stringify({ ...revisits(), [key]: new Date().toISOString() }));
  } catch {
    /* private mode */
  }
}
export const isDue = (s: Star, back: Record<string, string>, now = Date.now()) => {
  const last = [s.at, back[s.key] ?? ""].sort().pop()!;
  return !!last && now - new Date(last).getTime() >= REVISIT_DAYS * 86_400_000;
};

export type Reward = { at: number; es: string; en: string; icon: string };
/** The rewards: one every ten stars. Names in the learner's own language (Spanish course: English names; English course: Spanish). */
export const REWARDS: Reward[] = [
  { at: 10, icon: "🥉", es: "Primera parada: la estación", en: "First stop: the tapas bar" },
  { at: 20, icon: "🚌", es: "Experto del autobús rojo", en: "Plaza regular" },
  { at: 30, icon: "🚇", es: "As del metro", en: "Metro master" },
  { at: 40, icon: "🌉", es: "Paseo por el Támesis", en: "Siesta champion" },
  { at: 50, icon: "🎡", es: "Vistas desde el London Eye", en: "Fiesta star" },
  { at: 60, icon: "🏆", es: "Mapa de estrellas completo", en: "Big Star Map complete" },
];
/** The reward for a given milestone, past the first map too (70, 80…). */
export const rewardAt = (n: number): Reward => REWARDS.find((r) => r.at === n) ?? { at: n, icon: "🌟", es: `${n} estrellas`, en: `${n} stars` };
