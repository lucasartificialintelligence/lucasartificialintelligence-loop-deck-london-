/**
 * 26 Dec (improvement #9, one source of truth for levels): every Classroom lesson, film, story chapter and storybook has
 * its own level in its content. This prints the LEVEL_MAP lines for them, so the badge on each page says exactly what the
 * card in the list says. Run: npx tsx scripts/gen-level-map.ts  (tests/activity-level.test.ts checks it still matches).
 */
import { LESSONS } from "../content/classroom";
import { FILMS } from "../content/films";
import { CHAPTERS } from "../content/chapters";
import { BOOKS } from "../content/storybooks";

/** "A1–A2" → "beginner"; "A2–B1" → "beginner+intermediate"; "B1–B2" → "intermediate"; "C1–C2" → "advanced". */
export function cefrToLevels(cefr: string): string {
  const band = (c: string) => (c.startsWith("A") ? "beginner" : c.startsWith("B") ? "intermediate" : "advanced");
  const [a, b = a] = cefr.split(/[–-]/).map((x) => x.trim());
  const from = band(a!);
  const to = band(b!);
  return from === to ? `${from}:${cefr}` : `${from}+${to}:${cefr}`;
}

export function generated(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of LESSONS) out[`/classroom/${l.id}`] = cefrToLevels(l.level);
  for (const f of FILMS) out[`/cine/${f.id}`] = cefrToLevels(f.level);
  for (const c of CHAPTERS) out[`/chapters/${c.id}`] = cefrToLevels(c.level);
  for (const b of BOOKS) out[`/cuentos/${b.id}`] = cefrToLevels(b.cefr);
  return out;
}

if (process.argv[1]?.endsWith("gen-level-map.ts")) {
  for (const [k, v] of Object.entries(generated())) console.log(`  "${k}": "${v}",`);
}
