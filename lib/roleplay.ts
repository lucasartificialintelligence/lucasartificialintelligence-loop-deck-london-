/** How a roleplay answer is judged (components/RolePlay.tsx). Forgiving: it's a conversation, not an exam. */
import { spokenMatch } from "./wordbank";
import type { RoleTurn } from "@/content/roleplays";

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** "Sorry?", "slower", "again", "más despacio", "¿cómo?": the learner asking to hear it again. */
export const asksAgain = (heard: string) => /\b(sorry|pardon|slower|again|repeat|what)\b|m[aá]s despacio|otra vez|c[oó]mo\b|perd[oó]n|repet|repit/i.test(heard) && heard.trim().split(/\s+/).length <= 6;
/** One word, when the scene's answer is a sentence of three words or more (and it isn't "sorry?"): the call asks for a
 *  full sentence once, with no mark against you (19 Dec). */
export const oneWord = (heard: string, model: string) => heard.trim().split(/\s+/).filter(Boolean).length === 1 && model.trim().split(/\s+/).length >= 3 && !asksAgain(heard);

/** The tone you used, if what was heard matches one of a curveball's three ways (best match, at least OK). */
export function toneOf(turn: RoleTurn, heard: string): NonNullable<RoleTurn["tones"]>[number] | null {
  let best: NonNullable<RoleTurn["tones"]>[number] | null = null;
  let score = 0;
  for (const x of turn.tones ?? []) {
    const m = spokenMatch(heard, x.say);
    if (m > score) (score = m), (best = x);
  }
  return score >= OK ? best : null;
}

/** 0–1: the best match against the answers; a key word (the dish, the drink, card or cash) is enough on its own. */
export function judge(turn: RoleTurn, heard: string): { score: number; best: string } {
  const h = norm(heard);
  let best = turn.answers[0]!;
  let score = 0;
  for (const a of [...turn.answers, ...(turn.tones ?? []).map((x) => x.say)]) {
    const m = spokenMatch(heard, a);
    if (m > score) (score = m), (best = a);
  }
  if (turn.keys?.some((k) => new RegExp(`(^|\\s)${norm(k)}(\\s|$)`).test(h.replace(/[^\p{L}\p{N} ]/gu, " ")))) score = Math.max(score, 0.75);
  return { score, best };
}
export const OK = 0.6;

/**
 * What to say next, before you speak (the owner, 17 Dec: "the tiny chips don't tell a learner what to say next"):
 * the goal in the learner's own language, taken from the whisper's first half ("Tell them to eat it: «Cómelo.»" →
 * "Tell them to eat it"), and up to three ways to say it to tap and hear.
 */
export function cueFor(turn: { whisper: string; answers: string[] }): { goal: string; examples: string[] } {
  const i = turn.whisper.indexOf(": «");
  const goal = (i > 0 ? turn.whisper.slice(0, i) : turn.whisper).trim();
  const seen = new Set<string>();
  const examples = turn.answers.filter((a) => {
    const k = a.toLowerCase();
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  return { goal, examples: examples.slice(0, 3) };
}

/**
 * An example answer cut into pieces, with the turn's key words marked (17 Dec: "bold the reusable formula words", e.g.
 * **Llevo** tres horas trabajando). Accents and capitals don't matter for the match.
 */
export function boldKeys(text: string, keys: string[]): { text: string; key: boolean }[] {
  const norm = (w: string) => w.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9']/g, "");
  const ks = new Set(keys.map(norm).filter(Boolean));
  const out: { text: string; key: boolean }[] = [];
  for (const piece of text.split(/(\s+)/)) {
    const key = !!piece.trim() && ks.has(norm(piece));
    const last = out[out.length - 1];
    if (last && last.key === key) last.text += piece;
    else out.push({ text: piece, key });
  }
  return out;
}

/** Words onto lines of at most `width` characters, at most `max` lines (the last one ends in … if cut). */
export function wrap(text: string, width: number, max: number): string[] {
  const out: string[] = [];
  let cur = "";
  for (const w of text.split(/\s+/)) {
    if ((cur + " " + w).trim().length > width && cur) {
      out.push(cur);
      cur = w;
    } else cur = (cur + " " + w).trim();
  }
  if (cur) out.push(cur);
  if (out.length > max) {
    const kept = out.slice(0, max);
    kept[max - 1] = kept[max - 1]!.replace(/\s*\S*$/, "") + "…";
    return kept;
  }
  return out;
}

/** Did you use your aim phrase? Most of its words (ignoring … gaps) turn up in one of your answers. */
export function aimUsed(aim: string, heard: string[]): boolean {
  const norm = (x: string) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9' ]/g, " ");
  const words = norm(aim).split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return false;
  return heard.some((h) => {
    const got = new Set(norm(h).split(/\s+/));
    return words.filter((w) => got.has(w)).length / words.length >= 0.6;
  });
}


/**
 * The end-of-level dinner, remixed (17 Dec): one random twist during the meal and one at the bill, drawn fresh from a
 * seed each time. Twists land before "how was everything?" (turn 5) and before "card or cash?" (the last turn).
 */
export function remixTurns<T>(turns: T[], twists: (T & { at: "meal" | "bill" })[], seed: number): T[] {
  let r = seed % 2147483647 || 1;
  const pick = <X,>(xs: X[]) => {
    r = (r * 16807) % 2147483647;
    return xs[r % xs.length]!;
  };
  const meal = twists.filter((x) => x.at === "meal");
  const bill = twists.filter((x) => x.at === "bill");
  const out = [...turns];
  if (bill.length && out.length >= 2) out.splice(out.length - 1, 0, strip(pick(bill)));
  if (meal.length && out.length >= 5) out.splice(4, 0, strip(pick(meal)));
  return out;
}
const strip = <T,>(x: T & { at?: string }): T => {
  const { at: _at, ...rest } = x as T & { at?: string };
  void _at;
  return rest as T;
};

/** Someone cuts in after your second answer, then you take the floor back (17 Dec: interruption mode). */
export function withCutIn<T>(turns: T[], cut: { staff: T; back: T; phone: T }, hasStaff: boolean): T[] {
  if (turns.length < 3) return turns;
  const out = [...turns];
  out.splice(2, 0, ...(hasStaff ? [cut.staff, cut.back] : [cut.phone]));
  return out;
}

/** The turns that weren't right first time (26 Dec, late: they go to the review queue by themselves). Repairs don't count. */
export function missedTurns<T extends { answers: string[] }>(play: { turns: T[] }, results: ({ first: boolean } | null | undefined)[]): T[] {
  return results.flatMap((r, i) => (r && !r.first && play.turns[i] && play.turns[i]!.answers.length ? [play.turns[i]!] : []));
}
