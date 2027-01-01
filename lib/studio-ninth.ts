/**
 * The ninth set (1 Jan 2027), studio side, pure: hard-line alerts (#21), A/B counts (#22), CSV lessons as drafts (#23)
 * and a pack snippet from learner requests (#20). Nothing here saves or publishes by itself.
 */
import type { Insight } from "@/lib/insights";
import type { Lesson } from "@/lib/types";

/** Lines most learners miss: enough attempts, a low average. Worst first. */
export function hardLines(rows: Insight[], o: { minAttempts?: number; below?: number } = {}): Insight[] {
  const min = o.minAttempts ?? 5;
  const below = o.below ?? 55;
  return rows.filter((r) => r.attempts >= min && r.average < below).sort((a, b) => a.average - b.average || b.attempts - a.attempts);
}

/** A/B: which version a device gets, steady for that device (hash of its id). */
export function abSide(deviceId: string, test: string): "a" | "b" {
  let h = 0;
  for (const ch of `${test}:${deviceId}`) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h % 2 ? "b" : "a";
}

/** From usage counts (/ab/<test>/<a|b> and /ab/<test>/<a|b>/done): starts, finishes and the finish rate per side. */
export function abCounts(rows: { page: string; views: number }[]) {
  const t = new Map<string, { a: { start: number; done: number }; b: { start: number; done: number } }>();
  for (const r of rows) {
    const m = r.page.match(/^\/ab\/([a-z0-9-]+)\/(a|b)(\/done)?$/);
    if (!m) continue;
    const e = t.get(m[1]!) ?? { a: { start: 0, done: 0 }, b: { start: 0, done: 0 } };
    e[m[2] as "a" | "b"][m[3] ? "done" : "start"] += Number(r.views) || 0;
    t.set(m[1]!, e);
  }
  const rate = (x: { start: number; done: number }) => (x.start ? Math.round((x.done / x.start) * 100) : null);
  return [...t].map(([test, v]) => ({ test, a: { ...v.a, rate: rate(v.a) }, b: { ...v.b, rate: rate(v.b) } }));
}

/** A tiny CSV reader: commas, double-quoted fields with "" for a quote, a header row. */
export function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let f = "";
  let inQ = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]!;
    if (inQ) {
      if (ch === '"' && text[i + 1] === '"') (f += '"'), i++;
      else if (ch === '"') inQ = false;
      else f += ch;
    } else if (ch === '"') inQ = true;
    else if (ch === ",") row.push(f), (f = "");
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(f);
      if (row.some((x) => x.trim())) rows.push(row);
      row = [];
      f = "";
    } else f += ch;
  }
  row.push(f);
  if (row.some((x) => x.trim())) rows.push(row);
  const [head, ...body] = rows;
  if (!head) return [];
  const keys = head.map((h) => h.trim().toLowerCase());
  return body.map((r) => Object.fromEntries(keys.map((k, i) => [k, (r[i] ?? "").trim()])));
}

export const CSV_COLUMNS = ["lesson", "title", "title_es", "goal_es", "module", "prompt_es", "answer", "also"] as const;

/** Rows → draft lessons: one lesson per `lesson` id, a Guide intro then one prompt per row. Errors per row. */
export function csvLessons(text: string): { lessons: Lesson[]; errors: string[] } {
  const rows = parseCsv(text);
  const errors: string[] = [];
  const by = new Map<string, Lesson>();
  rows.forEach((r, i) => {
    const at = `row ${i + 2}`;
    const id = (r.lesson ?? "").toLowerCase();
    if (!/^[a-z0-9-]{1,20}$/.test(id)) return errors.push(`${at}: lesson id (lowercase, numbers, dashes)`);
    if (!r.prompt_es || !r.answer) return errors.push(`${at}: prompt_es and answer are needed`);
    let l = by.get(id);
    if (!l) {
      if (!r.title || !r.title_es || !r.goal_es) return errors.push(`${at}: the first row of ${id} needs title, title_es and goal_es`);
      const mod = Number(r.module) || 0;
      l = { id, module: mod, title: r.title, titleEs: r.title_es, goalEs: r.goal_es, minutes: 10, track: mod ? undefined : "lab", segments: [{ id: "intro", kind: "say", voice: "guide", lang: "es", text: r.goal_es }] } as Lesson;
      by.set(id, l);
    }
    const answers = [r.answer, ...(r.also ? r.also.split("|") : [])].map((t) => ({ text: t.trim() })).filter((a) => a.text);
    l.segments.push({ id: `p${l.segments.length}`, kind: "prompt", es: r.prompt_es, answers, tags: [] } as Lesson["segments"][number]);
  });
  return { lessons: [...by.values()], errors };
}

/**
 * Chosen learner requests → a life-pack section to paste into a pack in content/life-packs.ts. You write each model
 * line (and the fast and problem lines after pasting); the request is kept as the meaning.
 */
export function requestPackSnippet(o: { id: string; title: string; lines: { ask: string; model: string }[] }): string {
  const esc = (s: string) => JSON.stringify(s);
  const cards = o.lines.map((l, i) => `      c(${esc(`${o.id}-${i + 1}`)}, ${esc(l.ask)}, [${esc(l.model)}, ${esc(l.ask)}], [${esc(l.model)}, ${esc(l.ask)}], [${esc(l.model)}, ${esc(l.ask)}], [${esc(l.model)}, ${esc(l.ask)}]),`);
  return `  {\n    id: ${esc(o.id)},\n    title: ${esc(o.title)},\n    cards: [\n${cards.join("\n")}\n    ],\n  },`;
}
