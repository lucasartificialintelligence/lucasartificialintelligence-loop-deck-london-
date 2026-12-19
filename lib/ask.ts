/**
 * The "ask a question" warm-up (19 Dec): before a call, the learner asks one question out loud. Role-plays are mostly
 * answering, so asking is the part people freeze on. Plain-language prompts (no grammar words), checked on the first
 * word heard; a typed "?" also counts. Nothing is recorded.
 */
export type AskPrompt = { task: string; one: string };

const ES_WORDS = ["que", "donde", "cuando", "como", "cuanto", "cuanta", "cuantos", "cuantas", "quien", "quienes", "cual", "cuales", "por", "hay", "tiene", "tienes", "tienen", "puedo", "puede", "puedes", "podria", "me", "a", "de", "se", "sabe", "sabes"];
const EN_WORDS = ["what", "where", "when", "how", "who", "which", "why", "whose", "is", "are", "can", "could", "do", "does", "did", "have", "has", "will", "would", "may", "shall", "should", "excuse"];

const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Does it sound like a question? A "?" anywhere, or a question opener ("¿A qué hora…?", "Where…?"). */
export function isQuestion(heard: string, lang: "en" | "es"): boolean {
  const h = heard.trim();
  if (!h) return false;
  if (/[?¿]/.test(h)) return true;
  const words = plain(h).replace(/[^a-z\s']/g, " ").split(/\s+/).filter(Boolean);
  if (words.length < 2) return false;
  const first = words[0]!;
  if (lang === "en") return EN_WORDS.includes(first);
  // "a qué hora", "de dónde", "por qué", "me puede…", "se puede…": the opener can be two words.
  if (["a", "de", "por", "me", "se"].includes(first)) return ["que", "donde", "cuando", "quien", "cual", "puede", "puedes", "podria", "cuanto"].includes(words[1]!);
  return ES_WORDS.includes(first);
}

/** Tasks in the learner's own language (ui); `one` is one way to ask it, in the language they're learning. */
export const ASK: Record<"en" | "es", { starters: string; prompts: AskPrompt[] }> = {
  // Learning Spanish (tasks in English).
  es: {
    starters: "¿Dónde…? · ¿A qué hora…? · ¿Cuánto…? · ¿Tiene…? · ¿Puedo…?",
    prompts: [
      { task: "Ask where the toilets are.", one: "¿Dónde están los baños?" },
      { task: "Ask what time the train leaves.", one: "¿A qué hora sale el tren?" },
      { task: "Ask how much it costs.", one: "¿Cuánto cuesta?" },
      { task: "Ask if they have a table for two.", one: "¿Tiene una mesa para dos?" },
      { task: "Ask if you can pay by card.", one: "¿Puedo pagar con tarjeta?" },
      { task: "Ask your friend what they did at the weekend.", one: "¿Qué hiciste el fin de semana?" },
    ],
  },
  // Learning English (tasks in Spanish).
  en: {
    starters: "Where…? · What time…? · How much…? · Have you got…? · Can I…?",
    prompts: [
      { task: "Pregunta dónde están los baños.", one: "Where are the toilets?" },
      { task: "Pregunta a qué hora sale el tren.", one: "What time does the train leave?" },
      { task: "Pregunta cuánto cuesta.", one: "How much is it?" },
      { task: "Pregunta si tienen mesa para dos.", one: "Have you got a table for two?" },
      { task: "Pregunta si puedes pagar con tarjeta.", one: "Can I pay by card?" },
      { task: "Pregunta a tu amigo qué hizo el fin de semana.", one: "What did you do at the weekend?" },
    ],
  },
};
