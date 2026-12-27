/**
 * The level of any activity (19 Dec, the owner: "a little icon saying which level each activity is, so you're clear
 * you haven't gone into a higher level by mistake"). Loop Deck doesn't store a level on every page, so it's worked out:
 *   1. a few activities with a level of their own (the street, passport control, 60 seconds, the citizenship practice,
 *      reading stories and podcast episodes, which carry their own);
 *   2. a scene's call, dictation, map and summary take the level of the scene's lesson;
 *   3. anything on a path takes that path's level; on more than one path, the span (e.g. Beginner–Intermediate);
 *   4. the rest by a plain rule: course modules by their order, checkpoints by the modules they follow, and so on.
 * Pages that aren't activities (home, lists, settings) get nothing.
 */
import { LEVELS, pathFor, type Goal, type Level } from "@/lib/profile";
import { labKey, labPath } from "@/lib/lab-progress";
import { LEVEL_MAP } from "@/content/level-map";

export type Span = { levels: Level[]; cefr: string; all?: boolean };
const ORDER: Level[] = ["beginner", "intermediate", "advanced"];
const GOALS: Goal[] = ["conversation", "fluent", "travel", "work", "pronunciation"];

const span = (from: Level, to: Level = from, cefr?: string): Span => {
  const levels = ORDER.slice(ORDER.indexOf(from), ORDER.indexOf(to) + 1);
  const a = LEVELS[from].cefr.split("–")[0]!;
  const b = LEVELS[to].cefr.split("–").at(-1)!;
  return { levels, cefr: cefr ?? (from === to ? LEVELS[from].cefr : `${a}–${b}`) };
};
const ALL: Span = { levels: [...ORDER], cefr: "A1–C2", all: true };

/** Which levels' paths include this page (any goal, both courses). Built once. */
let onPaths: Map<string, Set<Level>> | null = null;
function pathLevels(key: string): Level[] {
  if (!onPaths) {
    onPaths = new Map();
    for (const learn of ["en", "es"] as const)
      for (const level of ORDER)
        for (const goal of GOALS)
          for (const s of pathFor({ learn, level, goal })) {
            const k = labKey(s.href);
            if (!onPaths.has(k)) onPaths.set(k, new Set());
            onPaths.get(k)!.add(level);
          }
  }
  const set = onPaths.get(key);
  return set ? ORDER.filter((l) => set.has(l)) : [];
}
const fromList = (levels: Level[]): Span => span(levels[0]!, levels.at(-1)!);

/** The course modules (l01–l24, es01–es12): 1–4 beginner, 5–8 the step up (A2–B1), 9 on intermediate. */
const byModule = (n: number): Span => (n <= 4 ? span("beginner") : n <= 8 ? span("beginner", "intermediate", "A2–B1") : span("intermediate"));

export function levelOf(href: string): Span | null {
  const path = labPath(href);
  const key = labKey(href);
  const es = /[?&]c=es\b/.test(href);

  // 1. Activities with their own level.
  const own = LEVEL_MAP[path];
  if (own) {
    const [lv, cefr] = own.split(":");
    const parts = lv!.split("+") as Level[];
    return span(parts[0]!, parts.at(-1)!, cefr);
  }
  if (path === "/calle" || path === "/aeropuerto") return span("beginner", "intermediate", "A2–B1");
  if (path === "/sesenta") return span("intermediate");
  if (path === "/terminaciones") return span("beginner");
  if (path === "/cine" || path.startsWith("/cine/")) return span("beginner", "intermediate", "A2–B1");
  if (path === "/classroom" || path.startsWith("/classroom/")) return span("beginner", "intermediate", "A1–B1");
  if (path === "/chapters" || path.startsWith("/chapters/")) return span("beginner", "intermediate", "A2–B1");
  if (path === "/advanced") return span("advanced", "advanced", "C1–C2");
  if (path === "/cuentos" || path.startsWith("/cuentos/")) return span("beginner", "beginner", "A1");
  if (path === "/karaoke" || path.startsWith("/karaoke/")) return span("beginner", "intermediate", "A1–A2");
  if (path === "/gcse") return span("beginner", "intermediate", "A2–B1");
  if (path === "/citizenship") return es ? span("beginner", "beginner", "A2") : span("intermediate", "intermediate", "B1");

  // 2. A scene's other pages: the level of its lesson.
  const hack = /^\/(?:llamada|dictado|mapa|resumen)\/(e[ns]h\d+)$/.exec(path)?.[1] ?? /^\/roleplay\/scene-(e[ns]h\d+)$/.exec(path)?.[1];
  if (hack) return levelOf(hack.startsWith("es") ? `/spanish/${hack}` : `/lesson/${hack}`);

  // 3. On a path.
  const onP = pathLevels(key);
  if (onP.length) return fromList(onP);

  // 4. Plain rules.
  const m = /^\/(?:lesson\/l|spanish\/es)(\d+)$/.exec(path);
  if (m) return byModule(Number(m[1]));
  if (/^\/(sounds|alphabet)\/(en|es)(\/\d+)?$/.test(path)) return span("beginner");
  if (/^\/lesson\/(boss-[a-z]+|welcome|chunks|c1)$/.test(path)) return span("beginner");
  if (path === "/lesson/c2") return span("beginner", "intermediate", "A2–B1");
  if (path === "/lesson/c3") return span("intermediate");
  if (/^\/lesson\/(rescue|pack)-[a-z]+$/.test(path)) return span("beginner", "intermediate", "A2–B1");
  if (/^\/lesson\/(lab-[a-z-]+|placement)$/.test(path)) return ALL;
  const h = /^\/spanish\/esh(\d+)$/.exec(path);
  if (h) return Number(h[1]) >= 34 ? span("intermediate") : span("beginner");
  if (path === "/spanish/trayecto") return span("beginner");
  // 26 Dec (#27): the Life in Spain packs.
  if (/^\/spanish\/eslife\d+$/.test(path)) return span("beginner", "intermediate", "A2–B1");
  // 27 Dec (growth #9): rescues, packs and street tests like the English course's; labs for all levels; bosses as labs.
  if (/^\/spanish\/(esr|espack)\d+$/.test(path)) return span("beginner", "intermediate", "A2–B1");
  if (path === "/spanish/esc1") return span("beginner");
  if (/^\/spanish\/esc[23]$/.test(path)) return span("beginner", "intermediate", "A2–B1");
  if (/^\/spanish\/(eslab|esboss)\d+$/.test(path)) return ALL;
  if (/^\/spanish\/esx\d+$/.test(path)) return span("beginner", "intermediate", "A2–B1");
  return null;
}

export const LEVEL_ICON: Record<Level, string> = { beginner: "🌱", intermediate: "📚", advanced: "⭐" };

/** "📚 Intermediate · B1–B2", "🌱📚 Beginner–Intermediate · A2–B1", "🌈 All levels". */
export function spanLabel(s: Span, ui: "en" | "es"): string {
  if (s.all) return ui === "es" ? "🌈 Todos los niveles" : "🌈 All levels";
  const icons = s.levels.map((l) => LEVEL_ICON[l]).join("");
  const names = [s.levels[0]!, s.levels.at(-1)!].filter((l, i, xs) => xs.indexOf(l) === i).map((l) => (ui === "es" ? LEVELS[l].es : LEVELS[l].en));
  return `${icons} ${names.join("–")} · ${s.cefr}`;
}

/** Above the learner's own level? Only when the activity starts higher than where they are. */
export const aboveLevel = (s: Span, mine: Level | null | undefined) => !!mine && !s.all && ORDER.indexOf(s.levels[0]!) > ORDER.indexOf(mine);
