/**
 * Building drills from small tables, so grammar is practised by ear without grammar words:
 *
 *   stretch   one sentence grown in steps ("I need to go" → "…to the station" → "…before six" → "…if I don't wanna miss
 *             it"): the steps a prompt's `grow` plays after its model answer
 *   contrast  one verb through the five times English cares about (habit, right now, finished, linked to now, used to),
 *             as spoken prompts
 *   gauntlet  rapid-fire prompts built to trip the Spanish-speaker habits, a little less thinking time each
 *
 * Every Spanish line is written by a person in the table: nothing is machine-conjugated.
 */
import type { Answer, PromptSegment, Tag } from "./types";

/** A piece of a sentence: Spanish and English, and (optionally) the London form of the whole sentence so far. */
export type Piece = { es: string; en: string; street?: string };

/**
 * Grow a sentence: step k is the core plus the first k pieces, each added at the end. The Spanish and English are
 * joined with a space; a piece that starts with a comma or full stop joins without one.
 */
export function stretch(core: Piece, pieces: Piece[]): { es: string; answers: Answer[] }[] {
  const join = (a: string, b: string) => (/^[,.?!]/.test(b) ? `${a}${b}` : `${a} ${b}`);
  const out: { es: string; answers: Answer[] }[] = [];
  let es = core.es.replace(/[.?!]$/, "");
  let en = core.en.replace(/[.?!]$/, "");
  for (const p of pieces) {
    es = join(es, p.es);
    en = join(en, p.en);
    out.push({ es: `${es}.`, answers: [{ text: en }, ...(p.street ? [{ text: p.street, street: true }] : [])] });
  }
  return out;
}

export type TimeRow = {
  /** habit (I work), now (I'm working), finished (I worked), linked (I've worked), usedTo (I used to work). */
  form: "habit" | "now" | "finished" | "linked" | "usedTo";
  es: string;
  en: string;
  street?: string;
};

const FORM_HINT: Record<TimeRow["form"], string> = {
  habit: "Siempre, como costumbre.",
  now: "Ahora mismo, o un plan ya decidido.",
  finished: "Terminado, con un cuándo.",
  linked: "Pasado que todavía importa ahora, sin un cuándo.",
  usedTo: "Antes sí, ahora ya no.",
};

/** One verb through the five times, as prompts with a whisper of when ("Antes sí, ahora ya no"). */
export function contrast(id: string, rows: TimeRow[], tags: Tag[] = ["tense"]): PromptSegment[] {
  return rows.map((r, i) => ({
    id: `${id}-${i + 1}`,
    kind: "prompt",
    es: `${FORM_HINT[r.form]} ${r.es}`,
    answers: [{ text: r.en }, ...(r.street ? [{ text: r.street, street: true }] : [])],
    think: 4,
    tags: Array.from(new Set([...tags, "tense" as Tag])),
  }));
}

export type Trap = { es: string; en: string; street?: string; tag: Tag; said?: string; fix?: string };

/**
 * Rapid-fire: each trap as a prompt, thinking time from 4 s down to 2.5 s across the run, so the habit is caught under
 * pressure. Traps with a known wrong answer bring Diego's version and the fix with them.
 */
export function gauntlet(id: string, traps: Trap[]): PromptSegment[] {
  return traps.map((t, i) => ({
    id: `${id}-${i + 1}`,
    kind: "prompt",
    es: t.es,
    answers: [{ text: t.en }, ...(t.street ? [{ text: t.street, street: true }] : [])],
    think: Math.round((4 - (1.5 * i) / Math.max(1, traps.length - 1)) * 10) / 10,
    tags: [t.tag],
    ...(t.said && t.fix ? { mistake: { said: t.said, fix: t.fix } } : {}),
  }));
}
