/**
 * Join the podcast (20 Dec, Gemini's review via the owner: "a listening page with a monologue bolted on"). For each
 * episode: a side to take before you listen (it becomes your topic afterwards), and two moments where a host pauses and
 * turns to you. Questions are in the language you're learning; `tr` and the sample answer help in your own language.
 * Nothing is scored or kept: the hosts react and the episode carries on.
 */
export type Side = { q: string; tr: string; options: { say: string; tr: string }[]; /** the hot seat prompt it leads to */ prompt: number };
export type Ask = { /** the transcript line it comes after */ after: number; by: string; q: string; tr: string; model: string; /** at the heart of the debate: brings back the side you took */ withSide?: boolean };
export type Join = { side: Side; asks: Ask[] };

export const JOIN: Record<string, Join> = {
  es_pod_001_finanzas: {
    side: { q: "¿A medias o según lo que gana cada uno?", tr: "Half each, or by what each person earns?", options: [{ say: "A medias", tr: "Half each" }, { say: "Según lo que gana cada uno", tr: "By what each person earns" }], prompt: 0 },
    asks: [
      { after: 3, by: "Lucía", q: "Oye, ¿y tú qué opinas? ¿Te parece justo pagar a medias?", tr: "Hey, what do you think? Does paying half each seem fair to you?", model: "No, no me parece justo, porque él gana menos.", withSide: true },
      { after: 8, by: "Dani", q: "¿Y tú? ¿Tendrías un fondo común con tu pareja?", tr: "And you? Would you have a shared pot with your partner?", model: "Sí, para los gastos fijos." },
    ],
  },
  es_pod_002_roles: {
    side: { q: "¿Una lista de tareas, o cada uno lo que pueda?", tr: "A list of jobs, or everyone does what they can?", options: [{ say: "Una lista de tareas", tr: "A list of jobs" }, { say: "Cada uno lo que pueda", tr: "Everyone does what they can" }], prompt: 0 },
    asks: [
      { after: 5, by: "Dani", q: "Y tú, ¿quién se acuerda de todo en tu casa?", tr: "And you, who remembers everything in your house?", model: "En mi casa, me acuerdo yo de todo." },
      { after: 9, by: "Lucía", q: "¿Tú llevas la cuenta de quién hace qué?", tr: "Do you keep score of who does what?", model: "Un poco, la verdad.", withSide: true },
    ],
  },
  es_pod_003_familia: {
    side: { q: "¿Cuánto tiempo de pantallas al día para un niño?", tr: "How much screen time a day for a child?", options: [{ say: "Una hora o menos", tr: "An hour or less" }, { say: "Más de una hora", tr: "More than an hour" }], prompt: 1 },
    asks: [
      { after: 3, by: "Lucía", q: "¿Y tú? ¿A qué hora te levantas normalmente?", tr: "And you? What time do you normally get up?", model: "Normalmente me levanto a las siete." },
      { after: 9, by: "Dani", q: "¿Y tú qué haces los domingos?", tr: "And what do you do on Sundays?", model: "Los domingos salgo con mis amigos." },
    ],
  },
  en_pod_001_money: {
    side: { q: "Fifty-fifty, or by what you earn?", tr: "¿A medias, o según lo que gana cada uno?", options: [{ say: "Fifty-fifty", tr: "A medias" }, { say: "By what you earn", tr: "Según lo que gana cada uno" }], prompt: 0 },
    asks: [
      { after: 3, by: "Priya", q: "What do you reckon? Is fifty-fifty fair?", tr: "¿Tú qué crees? ¿Es justo pagar a medias?", model: "Not really, because he earns less.", withSide: true },
      { after: 8, by: "Tom", q: "What about you? Would you have a joint account?", tr: "¿Y tú? ¿Tendrías una cuenta conjunta?", model: "Yes, for the bills." },
    ],
  },
  en_pod_002_roles: {
    side: { q: "A list of jobs, or just help when you can?", tr: "¿Una lista de tareas, o ayudar cuando puedas?", options: [{ say: "A list of jobs", tr: "Una lista de tareas" }, { say: "Help when you can", tr: "Ayudar cuando puedas" }], prompt: 0 },
    asks: [
      { after: 5, by: "Tom", q: "And at yours, who remembers everything?", tr: "¿Y en tu casa, quién se acuerda de todo?", model: "At mine, it's me." },
      { after: 9, by: "Priya", q: "Do you keep score?", tr: "¿Tú llevas la cuenta?", model: "A bit, to be honest.", withSide: true },
    ],
  },
  en_pod_003_family: {
    side: { q: "How much screen time a day for a child?", tr: "¿Cuánto tiempo de pantallas al día para un niño?", options: [{ say: "An hour or less", tr: "Una hora o menos" }, { say: "More than an hour", tr: "Más de una hora" }], prompt: 1 },
    asks: [
      { after: 3, by: "Priya", q: "And you? What time do you usually get up?", tr: "¿Y tú? ¿A qué hora te levantas normalmente?", model: "I usually get up at seven." },
      { after: 9, by: "Tom", q: "What do you do on Sundays?", tr: "¿Y tú qué haces los domingos?", model: "On Sundays I see my friends." },
    ],
  },
};

/** What the hosts say back: something you said, or nothing heard. */
export const REACT: Record<"es" | "en", { heard: string[]; quiet: string }> = {
  es: { heard: ["¡Buena respuesta!", "Ya veo, interesante.", "¡Me gusta!"], quiet: "No pasa nada, seguimos." },
  en: { heard: ["Good point!", "Fair enough.", "Love that."], quiet: "No worries, let's carry on." },
};

const plain = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9ñ\s-]/g, " ").replace(/\s+/g, " ").trim();

const STOP = new Set(["a", "an", "the", "to", "la", "las", "el", "los", "un", "una", "de", "y"]);
/** A phrase's word stems, so a phrase is still heard in another form ("echar una mano" in "echaba una mano"). */
const stems = (phrase: string) =>
  plain(phrase)
    .split(" ")
    .filter((w) => w && !STOP.has(w))
    .map((w) => (w.length <= 3 ? w : w.slice(0, Math.max(4, w.length - 2))));
function inLine(text: string, phrase: string): boolean {
  const words = plain(text).split(" ");
  const st = stems(phrase);
  if (!st.length) return false;
  const found = st.filter((s) => words.some((w) => (s.length <= 2 ? w === s : w.startsWith(s)))).length;
  return st.length <= 3 ? found === st.length : found / st.length >= 0.75;
}

/** Phrase catcher: is the phrase (in any form) in the line playing now or the one just before? Accents ignored. */
export function heardNow(lines: { text: string }[], i: number, phrase: string): boolean {
  return [i, i - 1].some((k) => k >= 0 && k < lines.length && inLine(lines[k]!.text, phrase));
}

/** Only phrases the episode actually says can be caught. */
export const catchable = (lines: { text: string }[], phrase: string) => lines.some((l) => inLine(l.text, phrase));
