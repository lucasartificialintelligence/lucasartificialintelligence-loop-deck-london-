/**
 * Public phrase pages (27 Dec, growth #7): "How to say … in Spanish" and "Cómo se dice … en inglés", one page per clean
 * practice sentence from the lessons, so search engines can find Loop Deck. Each page links back to the lesson where
 * it's practised out loud. Only sentences that read as a real phrase are used: no drill instructions ("From abrir"),
 * no gap fills, no "how do you say" prompts, nothing over 12 words.
 */
import { ALL_LESSONS } from "./lessons-list";
import { ES_ALL } from "@/content/spanish";

export type Phrase = { slug: string; course: "en" | "es"; from: string; to: string; also: string[]; context: string | null; lesson: { id: string; title: string; href: string } };

const BAD = /\bfrom [a-záéíóúñ]+\b|\bgap\b|hueco|c[oó]mo se dice|how do you say|\bdi(le)? que\b|\bsay\b|\bdile\b|\bpregunta(le)?\b(?! )|\.\.\.|…|\(|\)|=|→|\bor\b.*\?$|^\W/i;
const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

/** "In a shop: could you wrap it for me?" → context "In a shop", phrase "could you wrap it for me?" */
export function splitContext(cue: string): { context: string | null; text: string } {
  const m = /^([^:]{2,30}):\s+(.+)$/.exec(cue.trim());
  if (m && words(m[1]!) <= 4) return { context: m[1]!.trim(), text: m[2]!.trim() };
  return { context: null, text: cue.trim() };
}

/** One sentence that reads as a phrase someone would look up. */
export function clean(from: string, to: string): boolean {
  if (BAD.test(from) || BAD.test(to)) return false;
  const inner = from.replace(/[.!?]+$/, "");
  if (/[.!?]\s/.test(inner) || /:/.test(from)) return false; // more than one sentence, or still an instruction
  const a = words(from);
  const b = words(to);
  return a >= 2 && a <= 12 && b >= 2 && b <= 14;
}

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 70)
    .replace(/-$/, "");
}

const tidy = (s: string) => {
  const t = s.trim().replace(/\s+/g, " ");
  const c = t.charAt(0).toUpperCase() + t.slice(1);
  return /[.!?]$/.test(c) ? c : `${c}.`;
};

let cache: Phrase[] | null = null;

/** Every phrase page, both courses, with unique slugs. */
export function allPhrases(): Phrase[] {
  if (cache) return cache;
  const out: Phrase[] = [];
  const seen = new Set<string>();
  const add = (course: "en" | "es", cue: string, answers: string[], lesson: Phrase["lesson"]) => {
    const { context, text } = splitContext(cue);
    const to = answers[0] ?? "";
    if (!clean(text, to)) return;
    const key = `${course}|${text.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, "")}`;
    if (seen.has(key)) return;
    seen.add(key);
    let slug = slugify(text);
    if (!slug) return;
    while (out.some((p) => p.course === course && p.slug === slug)) slug = `${slug}-2`;
    const q = (x: string) => {
      const t = tidy(x);
      if (!/\?$/.test(text.trim()) || /\?$/.test(t)) return t;
      const t2 = t.replace(/[.!]$/, "?");
      return course === "es" && !t2.startsWith("¿") ? `¿${t2.charAt(0).toLowerCase()}${t2.slice(1)}` : t2;
    };
    out.push({ slug, course, from: tidy(text), to: q(to), also: answers.slice(1, 3).filter((x) => clean(text, x)).map(q), context, lesson });
  };
  for (const l of ALL_LESSONS)
    for (const s of l.segments)
      if (s.kind === "prompt")
        add(
          "en",
          s.es,
          s.answers.filter((a) => !a.street).map((a) => a.text),
          { id: l.id, title: (l as { titleEs?: string }).titleEs ?? l.title, href: `/lesson/${l.id}` },
        );
  for (const l of ES_ALL) for (const s of l.segments) if (s.kind === "prompt") add("es", s.cue, s.answers, { id: l.id, title: l.title, href: `/spanish/${l.id}` });
  cache = out;
  return out;
}

export const phrasesFor = (course: "en" | "es") => allPhrases().filter((p) => p.course === course);
export const findPhrase = (course: "en" | "es", slug: string) => allPhrases().find((p) => p.course === course && p.slug === slug) ?? null;
/** Up to n other phrases from the same lesson. */
export const related = (p: Phrase, n = 6) => allPhrases().filter((x) => x.course === p.course && x.lesson.id === p.lesson.id && x.slug !== p.slug).slice(0, n);
