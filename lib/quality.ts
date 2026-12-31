/**
 * The owner's quality dashboard (30 Dec, the third 30 #27): what still needs a native speaker, where the two courses
 * differ in size, and what's machine-drafted. Pure: computed from the content at build time.
 */
import { PRINTABLES } from "@/content/printables";
import { pieceChecked } from "@/lib/reviewed";
import { SCENES } from "@/content/real-life";
import { BRANCHES, CULTURE, SERIES, CHANTS, TABOO } from "@/content/more-2";
import { FIXES, MESSAGES, STORIES, STRESS, SWAPS, WHY } from "@/content/more-3";
import { PILOTS } from "@/content/pilots";
import { PACKS } from "@/content/countries";

export type Row = { what: string; es: number; en: number };
export function parity(): Row[] {
  return [
    { what: "Cut-and-make pieces", es: PRINTABLES.es.length, en: PRINTABLES.en.length },
    { what: "Real-life scenes", es: SCENES.es.length, en: SCENES.en.length },
    { what: "Branching conversations", es: BRANCHES.es.length, en: BRANCHES.en.length },
    { what: "Culture cards", es: CULTURE.es.length, en: CULTURE.en.length },
    { what: "Series episodes", es: SERIES.es.episodes.length, en: SERIES.en.episodes.length },
    { what: "Chants", es: CHANTS.es.length, en: CHANTS.en.length },
    { what: "Taboo cards", es: TABOO.es.length, en: TABOO.en.length },
    { what: "Stress lines", es: STRESS.es.length, en: STRESS.en.length },
    { what: "Swap frames", es: SWAPS.es.length, en: SWAPS.en.length },
    { what: "Spot-the-mistake lines", es: FIXES.es.length, en: FIXES.en.length },
    { what: "Retell stories", es: STORIES.es.length, en: STORIES.en.length },
    { what: "Message replies", es: MESSAGES.es.length, en: MESSAGES.en.length },
    { what: "Why cards (each course's own slips)", es: Object.keys(WHY.es).length, en: Object.keys(WHY.en).length },
  ];
}
export function review() {
  const all = [...PRINTABLES.es, ...PRINTABLES.en];
  const checked = all.filter(pieceChecked);
  return { pieces: all.length, checked: checked.length, waiting: all.filter((p) => !pieceChecked(p)).map((p) => p.id) };
}
export function drafts(): { page: string; lines: number; note: string }[] {
  return [
    { page: "/pt", lines: 18, note: "Portuguese (Brazil) interface pilot" },
    ...PILOTS.map((p) => ({ page: `/${p.code}`, lines: p.lessons.reduce((a, l) => a + l.lines.length, 0), note: `${p.lang} interface pilot` })),
    ...PACKS.map((p) => ({ page: `/spanish-world/${p.id}`, lines: p.lessons.reduce((a, l) => a + l.lines.length, 0) + p.scenes.reduce((a, s) => a + s.steps.length * 2, 0) + p.words.length, note: `Spanish from ${p.name} (country pack)` })),
  ];
}
