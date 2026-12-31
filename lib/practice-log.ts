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
    if (s < REVIEW_BELOW) addCards([{ course: c, prompt: t, model: t, from: c === "es" ? "Practice" : "Práctica", href: location.pathname + location.search, src: "quick" }], { again: true });
  } catch {
    /* storage full or blocked: nothing kept */
  }
}
