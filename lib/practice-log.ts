/**
 * The practice log (31 Dec, the sixth set #1–2): every spoken check in the app (packs, cut and make, drills) keeps
 * its line and the phone's estimate here, on this device. A line under 60% also goes into the one review queue, so
 * everything you miss comes back, wherever you missed it. Nothing is sent anywhere.
 */
import { addCards } from "@/lib/review";

export const SAYLOG_KEY = "loopdeck.saylog";
export type SayEntry = { c: "en" | "es"; t: string; s: number; at: string };
export const REVIEW_BELOW = 60;

export function readSayLog(): SayEntry[] {
  try {
    const v = JSON.parse(localStorage.getItem(SAYLOG_KEY) || "[]") as SayEntry[];
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

export function logSay(c: "en" | "es", t: string, s: number, now = new Date()) {
  try {
    const all = [...readSayLog(), { c, t, s, at: now.toISOString() }].slice(-800);
    localStorage.setItem(SAYLOG_KEY, JSON.stringify(all));
    // 2 Jan 2027 (milestones): a lifetime count per course, since the log keeps only the last 800.
    const k = `loopdeck.sayCount.${c}`;
    localStorage.setItem(k, String((Number(localStorage.getItem(k)) || 0) + 1));
    if (s < REVIEW_BELOW) addCards([{ course: c, prompt: t, model: t, from: c === "es" ? "Practice" : "Práctica", href: location.pathname + location.search, src: "quick" }], { again: true });
  } catch {
    /* storage full or blocked: nothing kept */
  }
}

/** The kind of miss, per line (1 Jan, review #33): mic/noise, missing words, a sound, or tired. For weak spots. */
export const KINDS_KEY = "loopdeck.missKinds";
export function logKind(c: "en" | "es", t: string, kind: string) {
  if (kind === "ok") return;
  try {
    const all = JSON.parse(localStorage.getItem(KINDS_KEY) || "{}") as Record<string, number>;
    all[`${c}:${kind}`] = (all[`${c}:${kind}`] ?? 0) + 1;
    localStorage.setItem(KINDS_KEY, JSON.stringify(all));
  } catch {
    /* not kept */
  }
  void t;
}
export function readKinds(c: "en" | "es"): Record<string, number> {
  try {
    const all = JSON.parse(localStorage.getItem(KINDS_KEY) || "{}") as Record<string, number>;
    return Object.fromEntries(Object.entries(all).filter(([k]) => k.startsWith(`${c}:`)).map(([k, v]) => [k.slice(3), v]));
  } catch {
    return {};
  }
}

/** The grammar coach (1 Jan, the ninth set #15): counts of slips the phone heard, by pattern, on this device only. */
export const COACH_KEY = "loopdeck.coach";
export function logCoach(c: "en" | "es", ids: string[]) {
  if (!ids.length) return;
  try {
    const all = JSON.parse(localStorage.getItem(COACH_KEY) || "{}") as Record<string, number>;
    for (const id of ids) all[`${c}:${id}`] = (all[`${c}:${id}`] ?? 0) + 1;
    localStorage.setItem(COACH_KEY, JSON.stringify(all));
  } catch {
    /* not kept */
  }
}
export function readCoach(c: "en" | "es"): Record<string, number> {
  try {
    const all = JSON.parse(localStorage.getItem(COACH_KEY) || "{}") as Record<string, number>;
    return Object.fromEntries(Object.entries(all).filter(([k]) => k.startsWith(`${c}:`)).map(([k, v]) => [k.slice(3), v]));
  } catch {
    return {};
  }
}

/** The Phone Lab (2 Jan 2027): what the phone heard against the line, the last 100 tries, on this device only. */
export const HEARD_KEY = "loopdeck.heardlog";
export type Heard = { c: "en" | "es"; target: string; heard: string; s: number; at: string };
export function logHeard(c: "en" | "es", target: string, heard: string, s: number) {
  try {
    const all = [...readHeard(), { c, target, heard: heard.slice(0, 200), s, at: new Date().toISOString() }].slice(-100);
    localStorage.setItem(HEARD_KEY, JSON.stringify(all));
  } catch {
    /* not kept */
  }
}
export function readHeard(): Heard[] {
  try {
    const v = JSON.parse(localStorage.getItem(HEARD_KEY) || "[]") as Heard[];
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
