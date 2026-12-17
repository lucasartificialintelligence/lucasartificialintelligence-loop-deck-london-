/**
 * My trouble sounds and phrases (Gemini, 17 Dec): what you found hardest, collected as you go, turned into a short
 * warm-up. A sound or letter whose best try stayed under 60 is kept; a Spanish phrase scored under 60 is kept; each
 * leaves the list once you get it to 75 or more. Kept on the phone only.
 */
import type { AlphaLang } from "./alphabet";

export type Trouble = { key: string; kind: "sound" | "letter" | "phrase"; lang: AlphaLang; label: string; href: string; at: string; lessonId?: string; promptId?: string };
const KEY = "loopdeck.trouble";

export function loadTrouble(): Record<string, Trouble> {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}") as Record<string, Trouble>;
  } catch {
    return {};
  }
}

/** Keep it (under 60) or let it go (75 or more); in between, leave it as it is. */
export function noteTrouble(t: Omit<Trouble, "at">, score: number, now = new Date()): void {
  try {
    const all = loadTrouble();
    if (score < 60) all[t.key] = { ...t, at: now.toISOString() };
    else if (score >= 75) delete all[t.key];
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* private mode */
  }
}

/** The ones for one language, most recent first, at most `n`. */
export function troubleFor(all: Record<string, Trouble>, lang: AlphaLang, n = 8): Trouble[] {
  return Object.values(all)
    .filter((t) => t.lang === lang)
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, n);
}
