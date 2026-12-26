/**
 * Question or statement? (26 Dec, #16): the same words, said two ways. In Spanish and in everyday English, a yes/no
 * question often has no other clue: the voice goes up at the end. A statement comes down.
 */
export const TUNE_PAIRS: Record<"en" | "es", { words: string; tr: string }[]> = {
  es: [
    { words: "Vienes mañana", tr: "You're coming tomorrow" },
    { words: "Tienes hambre", tr: "You're hungry" },
    { words: "Está abierto", tr: "It's open" },
    { words: "Hay mesa", tr: "There's a table" },
    { words: "Te gusta el café", tr: "You like coffee" },
    { words: "Es tu hermana", tr: "She's your sister" },
    { words: "Ya has comido", tr: "You've already eaten" },
    { words: "Vives aquí", tr: "You live here" },
  ],
  en: [
    { words: "You're coming tomorrow", tr: "Vienes mañana" },
    { words: "You've finished", tr: "Has terminado" },
    { words: "It's open", tr: "Está abierto" },
    { words: "She's your sister", tr: "Es tu hermana" },
    { words: "You like it", tr: "Te gusta" },
    { words: "He's here already", tr: "Ya está aquí" },
    { words: "You've been to Madrid", tr: "Has estado en Madrid" },
    { words: "It's free", tr: "Es gratis" },
  ],
};
export const asQuestion = (w: string, lang: "en" | "es") => (lang === "es" ? `¿${w}?` : `${w}?`);
export const asStatement = (w: string) => `${w}.`;
