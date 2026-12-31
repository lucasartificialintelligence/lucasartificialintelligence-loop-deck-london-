/**
 * The phrase finder's index (31 Dec, #12): every line a learner can say in one course, with where it lives and, when
 * we have it, what it means in the learner's own language, so they can search in either. Built when the site deploys.
 */
import { SCENES } from "@/content/real-life";
import { PRINTABLES, phrasesOf } from "@/content/printables";
import { courseLessons, lessonLines } from "@/lib/course-lines";
import { WORK, MESSAGES } from "@/content/more-3";
import { TEEN, NEWCOMER } from "@/content/more-4";
import { OFFICES, PARENTS_ABROAD, CROSS } from "@/content/more-5";
import { PACKS } from "@/content/countries";
import { allLessons, allScenes } from "@/content/pack-tools";

type C = "en" | "es";
export type Hit = { t: string; where: string; href: string };

export function phraseIndex(course: C): Hit[] {
  const ui = course === "es" ? "en" : "es";
  const q = course === "es" ? "?c=es" : "";
  const out: Hit[] = [];
  const add = (t: string, where: string, href: string) => t && out.push({ t, where, href });
  for (const s of SCENES[course]) for (const st of s.steps) {
    add(st.you, `${s.title[ui]}${st.hint ? ` · ${st.hint}` : ""}`, `/real-life/${s.id}${q}`);
    if (st.them) add(st.them, s.title[ui], `/real-life/${s.id}${q}`);
  }
  for (const l of courseLessons(course)) for (const t of lessonLines(course, l.id)) add(t, l.label[ui], l.href);
  for (const p of PRINTABLES[course]) for (const t of phrasesOf(p)) add(t, p.title[ui], `/make/${p.id}${q}`);
  for (const w of WORK[course]) for (const g of w.groups) for (const [t, m] of g.lines) add(t, `${w.title} · ${m}`, `/work/${w.id}${q}`);
  for (const m of MESSAGES[course]) add(m.reply, `${m.hint}`, `/messages${q}`);
  for (const t of TEEN[course]) for (const [s, m] of t.lines) add(s, `${t.title} · ${m}`, `/teen${q}`);
  if (course === "en") for (const g of NEWCOMER) for (const [s, m] of g.lines) add(s, `${g.head} · ${m}`, "/newcomer");
  for (const g of OFFICES[course]) for (const [s, m] of g.lines) add(s, `${g.head} · ${m}`, `/offices${q}`);
  for (const g of PARENTS_ABROAD[course]) for (const [s, m] of g.lines) add(s, `${g.head} · ${m}`, `/parents-abroad${q}`);
  for (const g of CROSS[course]) for (const [s, m] of g.lines) add(s, `${g.head} · ${m}`, `/teach/cross${q}`);
  if (course === "es")
    for (const p of PACKS) {
      for (const l of allLessons(p)) for (const [s, m] of l.lines) add(s, `${p.flag} ${p.name} · ${m}`, `/spanish-world/${p.id}`);
      for (const sc of allScenes(p)) for (const st of sc.steps) add(st.you, `${p.flag} ${p.name} · ${sc.title}`, `/spanish-world/${p.id}`);
    }
  const seen = new Set<string>();
  return out.filter((h) => !seen.has(`${h.t}|${h.href}`) && !!seen.add(`${h.t}|${h.href}`));
}
