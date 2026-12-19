/**
 * Word switch (19 Dec, from the owner's Gemini reel idea): three ending switches that turn words you know into words
 * you can say. Spanish course: -tion → -ción, -ity → -idad, -ous → -oso/-osa. English course: the same switches the
 * other way. Plus the traps that catch people. Learner-facing text has no grammar terms (owner's rule). We say
 * "hundreds of words", not an exact count.
 */
/** `alt`: other right answers (curiosa as well as curioso); `eg`: the word in a sentence, with its meaning. */
export type SwitchItem = { cue: string; say: string; rule: number; trap?: string; alt?: string[]; eg: [string, string] };
export type SwitchSet = { rules: { from: string; to: string; eg: [string, string][]; note?: string }[]; items: SwitchItem[]; intro: string; trapNote: string };

export const SWITCH: Record<"es" | "en", SwitchSet> = {
  // Learning Spanish: English word shown, say it in Spanish.
  es: {
    intro: "Hundreds of English words become Spanish with one small switch at the end. Three switches, then twelve quick words: see the English, say the Spanish.",
    trapNote: "Watch for the traps: a few words don't follow the switch.",
    rules: [
      { from: "-tion", to: "-ción", eg: [["information", "información"], ["action", "acción"], ["celebration", "celebración"]] },
      { from: "-ity", to: "-idad", eg: [["activity", "actividad"], ["reality", "realidad"], ["opportunity", "oportunidad"]] },
      { from: "-ous", to: "-oso / -osa", eg: [["curious", "curioso / curiosa"], ["famous", "famoso / famosa"], ["nervous", "nervioso / nerviosa"]], note: "-oso for a man or a boy (él es curioso), -osa for a woman or a girl (ella es curiosa)." },
    ],
    items: [
      { cue: "conversation", say: "conversación", rule: 0, eg: ["Tuvimos una conversación muy larga.", "We had a really long conversation."] },
      { cue: "situation", say: "situación", rule: 0, eg: ["La situación es complicada.", "The situation is complicated."] },
      { cue: "education", say: "educación", rule: 0, eg: ["La educación es muy importante.", "Education is really important."] },
      { cue: "nation", say: "nación", rule: 0, eg: ["Es una nación pequeña.", "It's a small nation."] },
      { cue: "university", say: "universidad", rule: 1, eg: ["Estudio en la universidad.", "I study at university."] },
      { cue: "possibility", say: "posibilidad", rule: 1, eg: ["Hay una posibilidad.", "There's a possibility."] },
      { cue: "community", say: "comunidad", rule: 1, eg: ["La comunidad local es muy activa.", "The local community is really active."] },
      { cue: "electricity", say: "electricidad", rule: 1, eg: ["No hay electricidad en el piso.", "There's no electricity in the flat."] },
      { cue: "delicious", say: "delicioso", rule: 2, alt: ["deliciosa"], eg: ["La tarta está deliciosa.", "The cake is delicious."] },
      { cue: "generous", say: "generoso", rule: 2, alt: ["generosa"], eg: ["Mi abuelo es muy generoso.", "My grandad is really generous."] },
      { cue: "mysterious", say: "misterioso", rule: 2, alt: ["misteriosa"], eg: ["Es un hombre misterioso.", "He's a mysterious man."] },
      { cue: "religious", say: "religioso", rule: 2, alt: ["religiosa"], eg: ["Es una fiesta religiosa.", "It's a religious festival."] },
      { cue: "dangerous", say: "peligroso", rule: 2, trap: "Trap: not «dangeroso». Dangerous is peligroso.", alt: ["peligrosa"], eg: ["Esta calle es peligrosa de noche.", "This street is dangerous at night."] },
      { cue: "a question", say: "una pregunta", rule: 0, trap: "Trap: to ask a question is hacer una pregunta. «Cuestión» means a matter or an issue.", eg: ["¿Puedo hacer una pregunta?", "Can I ask a question?"] },
      { cue: "actually", say: "en realidad", rule: 1, trap: "Trap: «actualmente» means currently. Actually is en realidad.", eg: ["En realidad, prefiero el té.", "Actually, I prefer tea."] },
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
      { cue: "conversación", say: "conversation", rule: 0, eg: ["We had a really long conversation.", "Tuvimos una conversación muy larga."] },
      { cue: "situación", say: "situation", rule: 0, eg: ["The situation's a bit complicated.", "La situación es un poco complicada."] },
      { cue: "educación", say: "education", rule: 0, eg: ["Education is really important.", "La educación es muy importante."] },
      { cue: "nación", say: "nation", rule: 0, eg: ["It's a small nation.", "Es una nación pequeña."] },
      { cue: "universidad", say: "university", rule: 1, eg: ["I'm at university.", "Estoy en la universidad."] },
      { cue: "posibilidad", say: "possibility", rule: 1, eg: ["There's a possibility it'll rain.", "Es posible que llueva."] },
      { cue: "comunidad", say: "community", rule: 1, eg: ["The local community is really active.", "La comunidad local es muy activa."] },
      { cue: "electricidad", say: "electricity", rule: 1, eg: ["There's no electricity in the flat.", "No hay electricidad en el piso."] },
      { cue: "delicioso", say: "delicious", rule: 2, eg: ["This cake is delicious.", "Esta tarta está deliciosa."] },
      { cue: "generoso", say: "generous", rule: 2, eg: ["My grandad is really generous.", "Mi abuelo es muy generoso."] },
      { cue: "misterioso", say: "mysterious", rule: 2, eg: ["He's a bit mysterious.", "Es un poco misterioso."] },
      { cue: "religioso", say: "religious", rule: 2, eg: ["It's a religious festival.", "Es una fiesta religiosa."] },
      { cue: "peligroso", say: "dangerous", rule: 2, trap: "Trampa: no es «peligrous». Peligroso es dangerous.", eg: ["This road is dangerous at night.", "Esta carretera es peligrosa de noche."] },
      { cue: "una pregunta", say: "a question", rule: 0, trap: "Trampa: hacer una pregunta es to ask a question. «Cuestión» es más bien an issue.", eg: ["Can I ask a question?", "¿Puedo hacer una pregunta?"] },
      { cue: "actualmente", say: "currently", rule: 1, trap: "Trampa: actualmente es currently. «Actually» significa en realidad.", eg: ["I'm currently living in London.", "Actualmente vivo en Londres."] },
    ],
  },
};

/** Same word, ignoring capitals, accents and punctuation; "la información" counts for "información". */
const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z\s]/g, " ").replace(/\s+/g, " ").trim();
export function saidIt(heard: string[], target: string, alt: string[] = []): boolean {
  if (alt.some((a) => saidIt(heard, a))) return true;
  const want = plain(target).replace(/^(a|an|the|una|un|la|el|en)\s+/, "");
  return heard.some((h) => ` ${plain(h)} `.includes(` ${want} `));
}

/** Sounds the same, spelt the English way (double letters, y for i, ph, th): right when spoken, with a spelling tip. */
const sound = (s: string) => plain(s).replace(/ph/g, "f").replace(/th/g, "t").replace(/y/g, "i").replace(/([a-z])\1+/g, "$1");
export function soundsRight(heard: string[], target: string, alt: string[] = []): boolean {
  if (alt.some((a) => soundsRight(heard, a))) return true;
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

/** What exactly is spelt differently, for the tip: a doubled letter, y for i (or the other way round). */
export function spellTip(heard: string, target: string, ui: "en" | "es"): string {
  const h = plain(heard);
  const t = plain(target);
  const dbl = /([a-z])\1/.exec(h)?.[1];
  if (dbl && !t.includes(dbl + dbl)) return ui === "en" ? `One ${dbl}, not two: ${target}.` : `Una sola ${dbl}: ${target}.`;
  const tdbl = /([a-z])\1/.exec(t)?.[1];
  if (tdbl && !h.includes(tdbl + tdbl)) return ui === "en" ? `Two ${tdbl}s: ${target}.` : `Con dos ${tdbl}: ${target}.`;
  if (h.includes("y") && !t.includes("y")) return ui === "en" ? `i, not y: ${target}.` : `Con i, no con y: ${target}.`;
  if (t.includes("y") && !h.includes("y")) return ui === "en" ? `y, not i: ${target}.` : `Con y, no con i: ${target}.`;
  return ui === "en" ? `Spelt: ${target}.` : `Se escribe: ${target}.`;
}

/** A typed answer that's right but missing an accent: «información», not «informacion». */
export function accentSlip(typed: string, target: string, alt: string[] = []): boolean {
  const low = (x: string) => x.toLowerCase().replace(/[^\p{L}\s]/gu, "").replace(/\s+/g, " ").trim();
  const t = low(typed);
  return ![target, ...alt].some((w) => t.includes(low(w).replace(/^(a|an|the|una|un|la|el|en)\s+/, ""))) && [target, ...alt].some((w) => /[áéíóúñü]/i.test(w));
}
