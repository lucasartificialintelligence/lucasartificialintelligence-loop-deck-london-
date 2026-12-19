/**
 * Word switch (19 Dec, from the owner's Gemini reel idea): three ending switches that turn words you know into words
 * you can say. Spanish course: -tion → -ción, -ity → -idad, -ous → -oso/-osa. English course: the same switches the
 * other way. Plus the traps that catch people. Learner-facing text has no grammar terms (owner's rule). We say
 * "hundreds of words", not an exact count.
 */
export type SwitchItem = { cue: string; say: string; rule: number; trap?: string };
export type SwitchSet = { rules: { from: string; to: string; eg: [string, string][] }[]; items: SwitchItem[]; intro: string; trapNote: string };

export const SWITCH: Record<"es" | "en", SwitchSet> = {
  // Learning Spanish: English word shown, say it in Spanish.
  es: {
    intro: "Hundreds of English words become Spanish with one small switch at the end. Three switches, then twelve quick words: see the English, say the Spanish.",
    trapNote: "Watch for the traps: a few words don't follow the switch.",
    rules: [
      { from: "-tion", to: "-ción", eg: [["information", "información"], ["action", "acción"], ["celebration", "celebración"]] },
      { from: "-ity", to: "-idad", eg: [["activity", "actividad"], ["reality", "realidad"], ["opportunity", "oportunidad"]] },
      { from: "-ous", to: "-oso / -osa", eg: [["curious", "curioso"], ["famous", "famoso"], ["nervous", "nervioso"]] },
    ],
    items: [
      { cue: "conversation", say: "conversación", rule: 0 },
      { cue: "situation", say: "situación", rule: 0 },
      { cue: "education", say: "educación", rule: 0 },
      { cue: "nation", say: "nación", rule: 0 },
      { cue: "university", say: "universidad", rule: 1 },
      { cue: "possibility", say: "posibilidad", rule: 1 },
      { cue: "community", say: "comunidad", rule: 1 },
      { cue: "electricity", say: "electricidad", rule: 1 },
      { cue: "delicious", say: "delicioso", rule: 2 },
      { cue: "generous", say: "generoso", rule: 2 },
      { cue: "mysterious", say: "misterioso", rule: 2 },
      { cue: "religious", say: "religioso", rule: 2 },
      { cue: "dangerous", say: "peligroso", rule: 2, trap: "Trap: not «dangeroso». Dangerous is peligroso." },
      { cue: "a question", say: "una pregunta", rule: 0, trap: "Trap: to ask a question is hacer una pregunta. «Cuestión» means a matter or an issue." },
      { cue: "actually", say: "en realidad", rule: 1, trap: "Trap: «actualmente» means currently. Actually is en realidad." },
    ],
  },
  // Learning English: Spanish word shown, say it in English.
  en: {
    intro: "Cientos de palabras en español pasan al inglés con un pequeño cambio al final. Tres cambios y luego doce palabras rápidas: ves el español y dices el inglés.",
    trapNote: "Cuidado con las trampas: algunas palabras no siguen el cambio.",
    rules: [
      { from: "-ción", to: "-tion (suena «shon»)", eg: [["información", "information"], ["acción", "action"], ["celebración", "celebration"]] },
      { from: "-dad", to: "-ty", eg: [["actividad", "activity"], ["realidad", "reality"], ["oportunidad", "opportunity"]] },
      { from: "-oso / -osa", to: "-ous", eg: [["curioso", "curious"], ["famoso", "famous"], ["nervioso", "nervous"]] },
    ],
    items: [
      { cue: "conversación", say: "conversation", rule: 0 },
      { cue: "situación", say: "situation", rule: 0 },
      { cue: "educación", say: "education", rule: 0 },
      { cue: "nación", say: "nation", rule: 0 },
      { cue: "universidad", say: "university", rule: 1 },
      { cue: "posibilidad", say: "possibility", rule: 1 },
      { cue: "comunidad", say: "community", rule: 1 },
      { cue: "electricidad", say: "electricity", rule: 1 },
      { cue: "delicioso", say: "delicious", rule: 2 },
      { cue: "generoso", say: "generous", rule: 2 },
      { cue: "misterioso", say: "mysterious", rule: 2 },
      { cue: "religioso", say: "religious", rule: 2 },
      { cue: "peligroso", say: "dangerous", rule: 2, trap: "Trampa: no es «peligrous». Peligroso es dangerous." },
      { cue: "una pregunta", say: "a question", rule: 0, trap: "Trampa: hacer una pregunta es to ask a question. «Cuestión» es más bien an issue." },
      { cue: "actualmente", say: "currently", rule: 1, trap: "Trampa: actualmente es currently. «Actually» significa en realidad." },
    ],
  },
};

/** Same word, ignoring capitals, accents and punctuation; "la información" counts for "información". */
const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z\s]/g, " ").replace(/\s+/g, " ").trim();
export function saidIt(heard: string[], target: string): boolean {
  const want = plain(target).replace(/^(a|an|the|una|un|la|el|en)\s+/, "");
  return heard.some((h) => ` ${plain(h)} `.includes(` ${want} `));
}

/** Sounds the same, spelt the English way (double letters, y for i, ph, th): right when spoken, with a spelling tip. */
const sound = (s: string) => plain(s).replace(/ph/g, "f").replace(/th/g, "t").replace(/y/g, "i").replace(/([a-z])\1+/g, "$1");
export function soundsRight(heard: string[], target: string): boolean {
  const want = sound(target).replace(/^(a|an|the|una|un|la|el|en)\s+/, "");
  return heard.some((h) => ` ${sound(h)} `.includes(` ${want} `));
}

/** A round: the given number of words in a shuffled order (seeded), always including two traps. */
export function round(set: SwitchSet, n: number, seed: number): SwitchItem[] {
  let s = seed >>> 0 || 1;
  const rnd = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 2 ** 32);
  const plainItems = set.items.filter((i) => !i.trap).sort(() => rnd() - 0.5).slice(0, Math.max(0, n - 2));
  const traps = set.items.filter((i) => i.trap).sort(() => rnd() - 0.5).slice(0, 2);
  const all = [...plainItems, ...traps];
  // Traps not first: the switches need to settle in before one breaks them.
  return [...all.slice(0, 3), ...all.slice(3).sort(() => rnd() - 0.5)];
}
