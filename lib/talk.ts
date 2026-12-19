/**
 * Speaking practice feedback (19 Dec): plain checks on what the phone heard, no grammar words. Did you keep going,
 * say why, say when, join your ideas? The phone's estimate of what it heard, never a grade.
 */
const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const has = (text: string, words: string[]) => {
  const t = ` ${plain(text).replace(/[^a-z'\s]/g, " ").replace(/\s+/g, " ")} `;
  return words.some((w) => t.includes(` ${w} `));
};

const WHY = { en: ["because", "so", "since", "that's why", "the reason"], es: ["porque", "por eso", "ya que", "como", "asi que"] };
const WHEN = {
  en: ["yesterday", "today", "tomorrow", "last", "next", "usually", "often", "always", "sometimes", "every", "weekend", "ago", "when", "morning", "evening", "year", "week"],
  es: ["ayer", "hoy", "manana", "pasado", "proximo", "que viene", "normalmente", "a menudo", "siempre", "a veces", "cada", "fin de semana", "hace", "cuando", "antes", "despues", "luego", "ano", "semana"],
};
const JOIN = { en: ["and", "but", "then", "also", "after that", "or"], es: ["y", "pero", "luego", "tambien", "despues", "o", "ademas"] };

export type TalkCheck = { words: number; enough: boolean; why: boolean; when: boolean; join: boolean };
export function checkTalk(text: string, lang: "en" | "es", target: number): TalkCheck {
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return { words, enough: words >= target, why: has(text, WHY[lang]), when: has(text, WHEN[lang]), join: has(text, JOIN[lang]) };
}

/** A clear "please repeat" (19 Dec), heard live: the examiner stops listening and says the question again. Stricter
 *  than the calls' check, so an answer that happens to start with "otra vez" or "what" isn't cut short. */
export const repeatAsk = (heard: string) => {
  const t = plain(heard).replace(/[^a-z'\s]/g, " ").replace(/\s+/g, " ").trim();
  return t.split(" ").length <= 8 && /\b(puede repetir|podria repetir|repita|repitalo|mas despacio|say that again|could you repeat|can you repeat|repeat that|repeat the question|pardon|slow down|more slowly|sorry what)\b/.test(t);
};

/** The model answer word by word, marking the ones the phone heard you say (accents and capitals ignored). */
export function modelHits(model: string, heard: string): { word: string; hit: boolean }[] {
  const said = new Set(plain(heard).replace(/[^a-z'\s]/g, " ").split(/\s+/).filter(Boolean));
  return model.split(/\s+/).map((word) => {
    const w = plain(word).replace(/[^a-z']/g, "");
    return { word, hit: !!w && said.has(w) };
  });
}
