/** A hack's look: its icon, its chapter's colour and name, and its number (for the lesson header and next card). */
import { TIP_ICONS } from "./tip-icons";
import { EN_TIP_CHAPTERS, EN_TIPS } from "@/content/english-tips";
import { ES_TIP_CHAPTERS, ES_TIPS } from "@/content/spanish-tips";

export type TipLook = { icon: string; color: string; chapter: string; n: number };

export function tipLook(id: string): TipLook | null {
  const en = /^enh(\d+)$/.exec(id);
  if (en) {
    const n = Number(en[1]);
    const c = EN_TIP_CHAPTERS.find((x) => x.ids.includes(n));
    return c ? { icon: TIP_ICONS[id] ?? c.icon, color: c.color, chapter: c.title, n } : null;
  }
  if (/^esh\d+$/.test(id)) {
    const c = ES_TIP_CHAPTERS.find((x) => x.ids.includes(id));
    const n = ES_TIPS.findIndex((l) => l.id === id) + 1;
    return c ? { icon: TIP_ICONS[id] ?? c.icon, color: c.color, chapter: c.title, n } : null;
  }
  return null;
}
export const EN_TIP_COUNT = EN_TIPS.length;
