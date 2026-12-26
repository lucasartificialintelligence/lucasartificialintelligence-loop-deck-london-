/**
 * The pattern index (26 Dec, #7): every pattern taught in the Classroom, each film's phrases to listen out for, and the
 * story chapter that goes with a lesson, in one searchable list. Built from the content itself, so it never drifts.
 */
import { lessonsFor } from "./classroom";
import { FILMS } from "./films";
import { CHAPTERS } from "./chapters";

export type Pattern = { text: string; meaning: string; href: string; from: string; kind: "class" | "film"; level: string; also?: { href: string; label: string } };

/** Lower case, no accents, no punctuation: "¿Dónde está?" matches "donde esta". */
export const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^\p{L}\p{N}\s']/gu, " ").replace(/\s+/g, " ").trim();

export function patternsFor(course: "en" | "es"): Pattern[] {
  const out: Pattern[] = [];
  const q = course === "es" ? "?c=es" : "";
  for (const l of lessonsFor(course)) {
    const ch = CHAPTERS.find((c) => c.lesson === l.id);
    const also = ch ? { href: `/chapters/${ch.id}`, label: ch.title } : undefined;
    const ok = (col: number) => !l.sayCols || l.sayCols.includes(col);
    const seen = new Set<string>();
    const add = (t: string, tr: string) => {
      if (seen.has(t)) return;
      seen.add(t);
      out.push({ text: t, meaning: tr, href: `/classroom/${l.id}`, from: l.title, kind: "class", level: l.level, also });
    };
    l.board.forEach((c, i) => ok(i) && c.rows.forEach((r) => add(r.t, r.tr)));
    (l.extra ?? []).forEach((x) => ok(x.col) && add(x.t, x.tr));
  }
  for (const f of FILMS.filter((x) => x.lang === course)) for (const p of f.phrases) out.push({ text: p.phrase, meaning: p.meaning, href: `/cine/${f.id}${q}`, from: f.title, kind: "film", level: f.level });
  return out;
}

export function search(all: Pattern[], query: string): Pattern[] {
  const words = fold(query).split(" ").filter(Boolean);
  if (!words.length) return all;
  return all.filter((p) => {
    const hay = fold(`${p.text} ${p.meaning} ${p.from}`);
    return words.every((w) => hay.includes(w));
  });
}
