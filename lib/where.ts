/**
 * Where am I? (19 Dec, the owner: "the paths need to clearly show what level you're working at… it's getting
 * muddled"). Finds which level's path a page belongs to, and which step it is, for the strip under the menu and
 * the level tabs on Your path. Pure, plus doneSteps (reads this device's own records).
 */
import { LEVELS, pathFor, type Goal, type Level, type Profile } from "@/lib/profile";
import { labKey, readLabs } from "@/lib/lab-progress";
import type { AlphaLang } from "@/lib/alphabet";

export const LEVEL_ORDER: Level[] = ["beginner", "intermediate", "advanced"];
export const LEVEL_ICON: Record<Level, string> = { beginner: "🌱", intermediate: "📚", advanced: "⭐" };

export type Here = { learn: AlphaLang; level: Level; index: number; total: number; title: string };

/** The step this page is on: the saved course and level first, then the other levels, then the other course. */
export function whereIs(href: string, p: Pick<Profile, "learn" | "level" | "goal"> | null): Here | null {
  const goal: Goal = p?.goal ?? "conversation";
  const key = labKey(href);
  const courses: AlphaLang[] = p ? [p.learn, p.learn === "en" ? "es" : "en"] : ["en", "es"];
  for (const learn of courses) {
    const levels = p && learn === p.learn ? [p.level, ...LEVEL_ORDER.filter((l) => l !== p.level)] : LEVEL_ORDER;
    for (const level of levels) {
      const steps = pathFor({ learn, level, goal });
      const index = steps.findIndex((s) => labKey(s.href) === key);
      if (index >= 0) return { learn, level, index, total: steps.length, title: steps[index]!.title };
    }
  }
  return null;
}

/** "📚 Intermediate · B1–B2", in the reader's language. */
export const levelLabel = (level: Level, ui: "en" | "es") => `${LEVEL_ICON[level]} ${ui === "es" ? LEVELS[level].es : LEVELS[level].en} · ${LEVELS[level].cefr}`;

export function doneSteps(hrefs: string[]): Set<string> {
  const out = new Set<string>();
  try {
    const en = new Set((JSON.parse(localStorage.getItem("loopdeck.attempts") || "[]") as { lessonId: string }[]).map((a) => a.lessonId));
    const es = new Set((JSON.parse(localStorage.getItem("loopdeck.es.attempts") || "[]") as { lessonId: string }[]).map((a) => a.lessonId));
    const labs = readLabs();
    const alpha = JSON.parse(localStorage.getItem("loopdeck.alpha") || "{}") as Record<string, string>;
    // 26 Dec (#1, the course map): Classroom lessons and films keep their own small records.
    const room = JSON.parse(localStorage.getItem("loopdeck.classroom") || "{}") as Record<string, string>;
    const films = JSON.parse(localStorage.getItem("loopdeck.films") || "{}") as Record<string, { watched?: string }>;
    for (const h of hrefs) {
      const id = h.split("/").pop()!;
      if ((h.startsWith("/lesson/") && en.has(id)) || (h.startsWith("/spanish/") && es.has(id)) || (h.startsWith("/roleplay/") && localStorage.getItem(`loopdeck.rp.${id}`))) out.add(h);
      else if (h.startsWith("/classroom/") && room[id]) out.add(h);
      else if (h.startsWith("/cine/") && films[id.split("?")[0]!]?.watched) out.add(h);
      // The labs and the sound sessions (18 Dec): their own small records on this phone.
      else if (labs[labKey(h)]) out.add(h);
      else {
        const snd = /^\/sounds\/(en|es)\/(\d+)$/.exec(h);
        if (snd && alpha[`sounds:${snd[1]}${snd[2]}`]) out.add(h);
      }
    }
  } catch {
    /* private mode: nothing marked */
  }
  return out;
}
