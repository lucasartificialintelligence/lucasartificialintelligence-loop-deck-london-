/**
 * Search (26 Dec, #31): type a phrase and see every lesson, Classroom pair, story, film, podcast, conversation and
 * book that has it. Built from the content itself, on the page, so nothing is sent anywhere.
 */
import { pathFor } from "@/lib/profile";
import { lessonsFor } from "@/content/classroom";
import { FILMS } from "@/content/films";
import { CHAPTERS } from "@/content/chapters";
import { BOOKS } from "@/content/storybooks";
import { READINGS } from "@/content/readings";
import { EPISODES } from "@/lib/podcasts";
import { talksFor } from "@/content/natural";
import { fold } from "@/content/patterns";

export type Hit = { kind: "lesson" | "class" | "film" | "story" | "book" | "read" | "podcast" | "talk"; title: string; href: string; text: string; snippet?: string };
const ICON: Record<Hit["kind"], string> = { lesson: "📘", class: "👩‍🏫", film: "🎞️", story: "📻", book: "📚", read: "📖", podcast: "🎙️", talk: "💬" };
export const iconOf = (k: Hit["kind"]) => ICON[k];

export function buildIndex(course: "en" | "es"): Hit[] {
  const q = course === "es" ? "?c=es" : "";
  const out: Hit[] = [];
  const seen = new Set<string>();
  for (const level of ["beginner", "intermediate", "advanced"] as const)
    for (const s of pathFor({ learn: course, level, goal: "conversation" })) {
      if (seen.has(s.href)) continue;
      seen.add(s.href);
      out.push({ kind: "lesson", title: s.title, href: s.href, text: `${s.title} ${s.note} ${s.focus ?? ""}` });
    }
  for (const l of lessonsFor(course)) out.push({ kind: "class", title: l.title, href: `/classroom/${l.id}`, text: [l.title, ...l.board.flatMap((c) => [c.label, ...c.rows.flatMap((r) => [r.t, r.tr])]), ...(l.extra ?? []).flatMap((x) => [x.t, x.tr])].join(" | ") });
  for (const f of FILMS.filter((x) => x.lang === course)) out.push({ kind: "film", title: f.title, href: `/cine/${f.id}${q}`, text: [f.title, f.summary, ...f.phrases.flatMap((p) => [p.phrase, p.meaning]), ...f.beats.flatMap((b) => [b.text, b.tr])].join(" | ") });
  for (const c of CHAPTERS.filter((x) => x.lang === course)) out.push({ kind: "story", title: c.title, href: `/chapters/${c.id}`, text: [c.title, c.intro, ...c.lines.flatMap((l) => [l.t, l.tr])].join(" | ") });
  for (const b of BOOKS) out.push({ kind: "book", title: b.title[course], href: `/cuentos/${b.id}${q}`, text: [b.title.es, b.title.en, ...b.pages.flatMap((p) => p.lines.flatMap((l) => [l.es, l.en]))].join(" | ") });
  for (const r of READINGS) out.push({ kind: "read", title: r.title[course], href: `/leer/${r.id}${q}`, text: [r.title.es, r.title.en, ...r.lines.flatMap((l) => [l.es, l.en])].join(" | ") });
  for (const e of EPISODES.filter((x) => x.lang === course)) out.push({ kind: "podcast", title: e.title, href: `/podcasts/${e.episode_id}${q}`, text: [e.title, e.summary ?? "", ...(e.transcript ?? []).flatMap((l) => [l.text, l.tr ?? ""])].join(" | ") });
  for (const t of talksFor(course)) out.push({ kind: "talk", title: t.title, href: `/natural${q}`, text: [t.title, t.intro, ...t.turns.flatMap((x) => [x.say, x.tr, x.model])].join(" | ") });
  return out;
}

/** Every word must be there (accents and punctuation ignored); the snippet is the line that holds the match. */
export function searchAll(index: Hit[], query: string, limit = 60): Hit[] {
  const words = fold(query).split(" ").filter((w) => w.length > 1);
  if (!words.length) return [];
  const res: (Hit & { score: number })[] = [];
  for (const h of index) {
    const all = fold(h.text);
    if (!words.every((w) => all.includes(w))) continue;
    const parts = h.text.split(" | ");
    const best = parts.find((p) => words.every((w) => fold(p).includes(w))) ?? parts.find((p) => words.some((w) => fold(p).includes(w)));
    const inTitle = words.every((w) => fold(h.title).includes(w));
    res.push({ ...h, snippet: best, score: (inTitle ? 10 : 0) + (best && words.every((w) => fold(best).includes(w)) ? 5 : 0) });
  }
  return res.sort((a, b) => b.score - a.score).slice(0, limit);
}
