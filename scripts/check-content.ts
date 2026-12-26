/**
 * One content checker (26 Dec, #43). Lists every line a learner sees and checks it for grammar terms, brand and exam
 * board names, medicine doses, banned words and Spanish words missing their accent. Run: npx tsx scripts/check-content.ts
 * (tests/content-check.test.ts runs the same checks on every build).
 */
import { LESSONS } from "../content/classroom";
import { FILMS } from "../content/films";
import { CHAPTERS } from "../content/chapters";
import { BOOKS } from "../content/storybooks";
import { NATURAL } from "../content/natural";
import { INTROS } from "../content/advanced-intros";
import { MIXUPS } from "../content/mixups";
import { PLACEMENT } from "../content/placement-check";
import { YOUR_OWN } from "../content/your-own";
import { TUNE_PAIRS } from "../content/tune-pairs";
import { COURSE_MAP } from "../content/course-map";
import { HUBS } from "../content/hubs";

export type Line = { where: string; text: string; lang: "es" | "en" | "mixed" };

export function allLines(): Line[] {
  const L: Line[] = [];
  const add = (where: string, text: string, lang: Line["lang"] = "mixed") => text && L.push({ where, text, lang });
  for (const l of LESSONS) {
    l.board.forEach((c) => (add(`${l.id} label`, c.label), c.rows.forEach((r) => (add(`${l.id}/${r.id}`, r.t, l.lang), add(`${l.id}/${r.id} tr`, r.tr)))));
    l.beats.forEach((b, k) => add(`${l.id} step ${k + 1}`, b.say));
    (l.extra ?? []).forEach((x, k) => add(`${l.id} extra ${k + 1}`, x.t, l.lang));
    l.checks.forEach((c, k) => add(`${l.id} check ${k + 1}`, `${c.q} ${c.why}`));
  }
  for (const f of FILMS) f.beats.forEach((b, k) => (add(`${f.id} line ${k + 1}`, b.text, f.lang), add(`${f.id} line ${k + 1} tr`, b.tr)));
  for (const c of CHAPTERS) c.lines.forEach((x, k) => (add(`${c.id} ${k + 1}`, x.t, c.lang), add(`${c.id} ${k + 1} tr`, x.tr)));
  for (const b of BOOKS) b.pages.forEach((p) => p.lines.forEach((x) => (add(`${b.id}/${p.id}`, x.es, "es"), add(`${b.id}/${p.id}`, x.en, "en"))));
  for (const t of NATURAL) t.turns.forEach((x, k) => (add(`${t.id} ${k + 1}`, x.say, t.lang), add(`${t.id} ${k + 1} model`, x.model, t.lang), x.curve && add(`${t.id} ${k + 1} curve`, x.curve.say, t.lang)));
  for (const [h, x] of Object.entries(INTROS)) (add(`intro ${h}`, x.en), add(`intro ${h}`, x.es));
  for (const c of ["en", "es"] as const) {
    MIXUPS[c].forEach((m) => add(`mixup ${m.id}`, m.tip));
    PLACEMENT[c].forEach((p, k) => add(`placement ${c} ${k + 1}`, p.kind === "hear" ? p.audio : p.model, c));
    TUNE_PAIRS[c].forEach((p, k) => add(`tune ${c} ${k + 1}`, p.words, c));
    COURSE_MAP[c].forEach((s) => s.cando.forEach((d) => (add(`map ${c} ${d.id}`, d.goal.en), add(`map ${c} ${d.id}`, d.goal.es))));
  }
  for (const [id, o] of Object.entries(YOUR_OWN)) (add(`own ${id}`, o.ask), add(`own ${id}`, o.example, id.startsWith("es") ? "es" : "en"));
  for (const h of Object.values(HUBS)) h.items.forEach((i) => (add(`hub ${i.title.en}`, i.line.en), add(`hub ${i.title.en}`, i.line.es)));
  return L;
}

const RULES: { name: string; re: RegExp; only?: Line["lang"][] }[] = [
  { name: "grammar term", re: /\b(verb|verbo|preterite|pret[eé]rito|imperfect[oa]?|subjunctive|subjuntivo|participle|participio|conjugat\w*|infinitive|infinitivo|tense|tiempo verbal|present perfect|past simple|adjective|adjetivo|adverb|adverbio|noun|sustantivo|pronoun|pronombre|auxiliary)\b/i },
  { name: "brand or method name", re: /\b(Duolingo|Babbel|Busuu|Michel Thomas|Pimsleur|Rosetta Stone)\b/i },
  { name: "exam board name", re: /\b(AQA|Edexcel|OCR|WJEC|Eduqas|Pearson)\b/ },
  { name: "flat white", re: /flat white/i },
  { name: "medicine dose", re: /\b\d+\s?(mg|ml|mililitros|milligrams?|microgram\w*)\b|\b(ibuprofen|paracetamol|ibuprofeno)\b[^.]*\b\d+/i },
  { name: "Spanish word missing its accent", re: /(^|[\s¿¡«"(])(tambien|despues|ingles|adios|aqui|alli|dias|facil|dificil|musica|telefono|numero|ultimo|rapido|pequeno|manana|senor|senora|cafe|ademas|jamas|aun no|sabado|miercoles|tamb)(?=[\s.,;:!?»")]|$)/i, only: ["es"] },
];

export function problems(lines = allLines()) {
  const out: { where: string; rule: string; text: string }[] = [];
  for (const l of lines) for (const r of RULES) if ((!r.only || r.only.includes(l.lang)) && r.re.test(l.text)) out.push({ where: l.where, rule: r.name, text: l.text });
  return out;
}

if (process.argv[1]?.endsWith("check-content.ts")) {
  const lines = allLines();
  const p = problems(lines);
  console.log(`${lines.length} lines checked, ${p.length} problem${p.length === 1 ? "" : "s"}.`);
  for (const x of p) console.log(`- [${x.rule}] ${x.where}: ${x.text}`);
  process.exit(p.length ? 1 : 0);
}
