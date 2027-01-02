/**
 * The tenth set (1 Jan 2027, late), pure helpers: the department term pack (#27), the native-review list (#28) and
 * the content gap report (#29). Seat numbers and marks only in term files; no names anywhere.
 */
import { CRIT } from "@/lib/teach-ninth";
import { SUBJECTS } from "@/content/subjects";
import { WORK } from "@/content/more-3";
import { MATS } from "@/content/seventh";
import { COMPLAINTS, INTERRUPT, SMALL_TALK } from "@/content/tenth";
import { PT_UNITS } from "@/content/portuguese";

export type TermFile = { kind: "loopdeck-term"; course: "en" | "es"; marks: Record<string, Record<string, number>> };

export function parseTerm(text: string): TermFile | null {
  try {
    const j = JSON.parse(text) as TermFile;
    if (j?.kind !== "loopdeck-term" || typeof j.marks !== "object" || !j.marks) return null;
    return { kind: j.kind, course: j.course === "en" ? "en" : "es", marks: j.marks };
  } catch {
    return null;
  }
}

/** Per class: how many seats were marked, and the average of each criterion (1 decimal). */
export function mergeTerm(files: { label: string; file: TermFile }[]) {
  return files.map(({ label, file }) => {
    const seats = Object.values(file.marks).filter((m) => CRIT.some((c) => typeof m[c] === "number"));
    const avg: Record<string, number> = {};
    for (const c of CRIT) {
      const xs = seats.map((m) => m[c]).filter((x): x is number => typeof x === "number");
      if (xs.length) avg[c] = Math.round((xs.reduce((a, x) => a + x, 0) / xs.length) * 10) / 10;
    }
    return { label, seats: seats.length, avg };
  });
}

export type ReviewItem = { id: string; pack: string; say: string; means: string };
/** Lines that need a native check, grouped by pack. Ids are stable: pack and the line itself. */
export function reviewItems(): ReviewItem[] {
  const out: ReviewItem[] = [];
  const add = (pack: string, say: string, means: string) => out.push({ id: `${pack}|${say}`, pack, say, means });
  for (const s of SUBJECTS) for (const t of [...s.ks3, ...s.ks4]) for (const [es, en] of [...t.words, ...t.lines]) add(`Subjects · ${s.title[1]}`, es, en);
  for (const c of ["es", "en"] as const) {
    for (const set of [...INTERRUPT[c], ...SMALL_TALK[c]]) for (const [say, means] of set.lines) add(`Talk · ${c === "es" ? "Spanish" : "English"}`, say, means);
    for (const x of COMPLAINTS[c]) for (const [say, means] of x.rungs) add(`Complaints · ${c === "es" ? "Spanish" : "English"}`, say, means);
  }
  for (const u of PT_UNITS) for (const l of u.lines) add("Portuguese pilot", l.pt, l.en);
  return out;
}

/** Lines per topic on each course, fewest first: work packs, speaking mats and subjects. */
export function contentGaps() {
  const rows: { area: string; topic: string; es: number; en: number }[] = [];
  const ids = new Set([...WORK.es.map((w) => w.id), ...WORK.en.map((w) => w.id)]);
  for (const id of ids) {
    const n = (c: "en" | "es") => WORK[c].find((w) => w.id === id)?.groups.reduce((a, g) => a + g.lines.length, 0) ?? 0;
    rows.push({ area: "Work", topic: id, es: n("es"), en: n("en") });
  }
  const mats = new Set([...MATS.es.map((m) => m.id), ...MATS.en.map((m) => m.id)]);
  for (const id of mats) {
    const n = (c: "en" | "es") => MATS[c].find((m) => m.id === id)?.prompts.length ?? 0;
    rows.push({ area: "Speaking mats", topic: id, es: n("es"), en: n("en") });
  }
  for (const s of SUBJECTS) for (const t of [...s.ks3, ...s.ks4]) rows.push({ area: `Subjects · ${s.title[1]}`, topic: t.title[1], es: t.words.length + t.lines.length, en: t.words.length + t.lines.length });
  return rows.sort((a, b) => Math.min(a.es, a.en) - Math.min(b.es, b.en));
}
