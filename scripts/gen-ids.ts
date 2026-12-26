/**
 * One canonical table of every module ID (26 Dec, late, Gemini: "lock a single canonical ID and ordering table so deep
 * links, progress keys and teacher sheets never drift"). IDs are what progress is saved under, so they never change once
 * shipped; the order here is the order of the course lists in the code. The spec's prose may say "module 19", but the
 * ID in this table is the one that counts. Run: npx tsx scripts/gen-ids.ts > docs/MODULE-IDS.md
 * (tests/module-ids.test.ts fails if the file is out of date or an ID repeats.)
 */
import { ALL_LESSONS } from "../lib/lessons-list";
import { ES_ALL } from "../content/spanish";

export function idRows(): { course: "en" | "es"; id: string; title: string }[] {
  return [
    ...ALL_LESSONS.map((l) => ({ course: "en" as const, id: l.id, title: l.title })),
    ...ES_ALL.map((l) => ({ course: "es" as const, id: l.id, title: l.title })),
  ];
}

export function idTable(): string {
  const rows = idRows();
  const clean = (s: string) => s.replace(/\|/g, "/").replace(/\s+/g, " ").trim();
  const part = (c: "en" | "es", h: string) => {
    const xs = rows.filter((r) => r.course === c);
    return [`## ${h} (${xs.length})`, "", "| # | ID | Title |", "|---|---|---|", ...xs.map((r, i) => `| ${i + 1} | ${r.id} | ${clean(r.title)} |`), ""].join("\n");
  };
  return [
    "# Module IDs (generated: do not edit by hand)",
    "",
    "Every module on both courses, in course order. Progress, deep links and teacher sheets use these IDs, and an ID never",
    "changes once shipped. Regenerate with `npx tsx scripts/gen-ids.ts > docs/MODULE-IDS.md`.",
    "",
    part("en", "English course (London English, Spanish screens)"),
    part("es", "Spanish course (Spain Spanish, English screens)"),
  ].join("\n");
}

if (process.argv[1]?.endsWith("gen-ids.ts")) process.stdout.write(idTable());
