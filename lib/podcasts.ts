/**
 * Podcast listening (19 Dec, from the owner's Gemini spec, adapted): pre-scripted episodes as JSON, one file each
 * under content/podcasts/, so another language is a new file, not new code. `audio_url` is null until the owner
 * records them ("AI voices now, your voice later"); until then the device's own voices read the script, at no cost
 * per play. Progress stays on this device: no account, nothing sent, no listener audio anywhere.
 */
import type { HotPrompt } from "@/lib/hotseat";
import es1 from "@/content/podcasts/es_pod_001_finanzas.json";
import es2 from "@/content/podcasts/es_pod_002_roles.json";
import es3 from "@/content/podcasts/es_pod_003_familia.json";
import en1 from "@/content/podcasts/en_pod_001_money.json";
import en2 from "@/content/podcasts/en_pod_002_roles.json";
import en3 from "@/content/podcasts/en_pod_003_family.json";

export type Audience = "consumer" | "school_safe";
export type Line = { start: number; end: number; speaker: string; text: string; tr?: string };
export type Episode = {
  episode_id: string;
  lang: "es" | "en";
  audience: Audience;
  topic: string;
  title: string;
  level: string;
  duration_seconds: number;
  audio_url: string | null;
  summary: string;
  speakers: Record<string, "a" | "b">;
  key_phrases: { phrase: string; meaning: string }[];
  transcript: Line[];
  /** Each question points at the line that answers it (evidence_seconds = that line's start), so a learner can hear it again. */
  checks: { q: string; o: string[]; a: number; evidence_seconds: number; evidence_quote: string }[];
  hot_seat_prompts: HotPrompt[];
};

export const EPISODES = [es1, es2, es3, en1, en2, en3] as unknown as Episode[];

/** Topics in the learner's own language, for the filter chips. */
export const TOPIC_LABEL: Record<string, { en: string; es: string }> = {
  "Managing Finances": { en: "Managing Finances", es: "El dinero en casa" },
  "Relationship Roles": { en: "Relationship Roles", es: "Quién hace qué" },
  "Raising Families": { en: "Raising Families", es: "Criar a los hijos" },
};

/** The list for a course. `school`: school-safe episodes only (teacher mode, class work). */
export function episodes(lang: "es" | "en", o: { school?: boolean; topic?: string } = {}): Episode[] {
  return EPISODES.filter((e) => e.lang === lang && (!o.school || e.audience === "school_safe") && (!o.topic || e.topic === o.topic));
}
export const episode = (id: string) => EPISODES.find((e) => e.episode_id === id) ?? null;

/** The line playing at time t (seconds), for the highlight. */
export function lineAt(e: Episode, t: number): number {
  let k = 0;
  e.transcript.forEach((l, i) => {
    if (l.start <= t + 0.05) k = i;
  });
  return k;
}
/** Skip ±15 s: the line nearest that time. */
export const skipTo = (e: Episode, from: number, by: number) => lineAt(e, Math.max(0, Math.min(e.duration_seconds, e.transcript[from]!.start + by)));

export const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s) % 60).padStart(2, "0")}`;

// Progress on this device only (the spec's POST /complete, without a server: nothing about the listener is sent).
const KEY = "loopdeck.podcasts";
export type Progress = Record<string, { listened?: string; hotSeat?: string; quiz?: string }>;
export function loadProgress(): Progress {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Progress;
    return v && typeof v === "object" ? v : {};
  } catch {
    return {};
  }
}
export function markDone(id: string, what: "listened" | "hotSeat" | "quiz", value?: string): Progress {
  const p = loadProgress();
  p[id] = { ...p[id], [what]: value ?? new Date().toISOString() };
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* private mode */
  }
  return p;
}
