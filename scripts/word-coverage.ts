/**
 * The most common 1,000 words (26 Dec, #26). Gathers every line each course says or asks the learner to say in the
 * language being learned, and checks it against the 1,000 most frequent words (content/freq/SOURCES.md). Spanish is
 * matched by base form (soy, eres, fue → ser); English by word form. Run: npx tsx scripts/word-coverage.ts
 */
import { readFileSync } from "node:fs";
import { ES_ALL } from "../content/spanish";
import { ALL_LESSONS } from "../lib/lessons-list";
import { allLines } from "./check-content";

const EN_TOP: string[] = JSON.parse(readFileSync("content/freq/en-top1000.json", "utf8"));
const ES_TOP: string[] = JSON.parse(readFileSync("content/freq/es-top1000.json", "utf8"));
const ES_FORMS: Record<string, string[]> = JSON.parse(readFileSync("content/freq/es-forms.json", "utf8"));

/** Every string in the target language inside a lesson: lines said in it, and the answers to give. */
function lessonText(lessons: unknown[], lang: "en" | "es"): string[] {
  const out: string[] = [];
  const walk = (x: unknown) => {
    if (!x || typeof x !== "object") return;
    if (Array.isArray(x)) return x.forEach(walk);
    const o = x as Record<string, unknown>;
    if (o.lang === lang && typeof o.text === "string") out.push(o.text);
    if (typeof o[lang] === "string") out.push(o[lang] as string);
    if (Array.isArray(o.answers)) for (const a of o.answers as (string | { text?: string })[]) out.push(typeof a === "string" ? a : (a?.text ?? ""));
    for (const v of Object.values(o)) if (typeof v === "object") walk(v);
  };
  walk(lessons);
  return out;
}

/** Swear words are frequent in film subtitles, and the course won't teach them. */
const NOT_TAUGHT = new Set(["shit", "fuck", "fucking", "damn", "ass", "bitch", "hell", "bastard", "joder", "mierda", "coño", "puta", "cabrón", "carajo", "maldito"]);
const tokens = (s: string) => s.toLowerCase().replace(/[’`]/g, "'").match(/[\p{L}']+/gu) ?? [];

export function coverage(course: "en" | "es") {
  const lessons = course === "es" ? (ES_ALL as unknown[]) : (Array.isArray(ALL_LESSONS) ? ALL_LESSONS : Object.values(ALL_LESSONS));
  const text = [...lessonText(lessons, course), ...allLines().filter((l) => l.lang === course).map((l) => l.text)];
  const used = new Set<string>();
  for (const line of text)
    for (const t of tokens(line)) {
      if (course === "en") {
        used.add(t);
        for (const part of t.split("'")) if (part) used.add(part);
      } else {
        used.add(t);
        for (const b of ES_FORMS[t] ?? []) used.add(b);
      }
    }
  const top = (course === "es" ? ES_TOP : EN_TOP).filter((w) => !NOT_TAUGHT.has(w));
  const missing = top.map((w, i) => ({ w, rank: i + 1 })).filter((x) => !used.has(x.w));
  return { lines: text.length, covered: top.length - missing.length, of: top.length, missing };
}

if (process.argv[1]?.endsWith("word-coverage.ts")) {
  for (const c of ["es", "en"] as const) {
    const r = coverage(c);
    console.log(`${c === "es" ? "Spanish" : "English"} course: ${r.covered} of ${r.of} most common words used (${r.lines} lines). Not yet: ${r.missing.slice(0, 60).map((x) => x.w).join(", ")}${r.missing.length > 60 ? "…" : ""}`);
  }
}
