/**
 * "How it works" for a session, in three short lines (17 Dec), shared by the microphone check and, since 18 Dec, the
 * fold-out "How it works" under a sounds or alphabet session's title (Gemini: "collapse it into a single muted line").
 */
export type HowKind = "lesson" | "sounds" | "letters";

export const HOW: Record<"en" | "es", Record<HowKind, string[]>> = {
  en: {
    lesson: [
      "You hear a sentence in English. Say it out loud in Spanish when you hear the chime.",
      "Then you hear the right answer, and your phone shows how close you were.",
      "Earphones and a quiet spot help the phone hear you. Loop Deck keeps no recordings of your voice.",
    ],
    sounds: [
      "You hear a Spanish word, slowly. Say it back out loud when you hear the chime.",
      "Your phone shows how close you were, with a tip on where your mouth and tongue go.",
      "Earphones and a quiet spot help the phone hear you. Loop Deck keeps no recordings of your voice.",
    ],
    letters: [
      "You hear a letter's name the Spanish way. Say it back out loud when you hear the chime.",
      "Your phone shows how close you were. Then you spell a few real words, letter by letter.",
      "Earphones and a quiet spot help the phone hear you. Loop Deck keeps no recordings of your voice.",
    ],
  },
  es: {
    lesson: [
      "Oyes una frase en español. Cuando suene el pitido, dila en inglés en voz alta.",
      "Luego oyes la respuesta buena y el móvil te dice cómo te salió.",
      "Con cascos y en un sitio tranquilo, el móvil te oye mejor. Loop Deck no guarda grabaciones de tu voz.",
    ],
    sounds: [
      "Oyes una palabra en inglés, despacio. Cuando suene el pitido, repítela en voz alta.",
      "El móvil te dice cómo te salió, con un consejo sobre dónde van la boca y la lengua.",
      "Con cascos y en un sitio tranquilo, el móvil te oye mejor. Loop Deck no guarda grabaciones de tu voz.",
    ],
    letters: [
      "Oyes el nombre de una letra a la inglesa. Cuando suene el pitido, repítelo en voz alta.",
      "El móvil te dice cómo te salió. Luego deletreas unas palabras reales, letra a letra.",
      "Con cascos y en un sitio tranquilo, el móvil te oye mejor. Loop Deck no guarda grabaciones de tu voz.",
    ],
  },
};

/** The one-line hook under a session's title. */
export const HOOK: Record<"en" | "es", Record<"sounds" | "letters", string>> = {
  en: { sounds: "Hear each word slowly, say it back after the chime, and see where your mouth goes.", letters: "Hear each letter the Spanish way, say it back after the chime, then spell real words." },
  es: { sounds: "Oye cada palabra despacio, repítela tras el pitido y mira cómo se pone la boca.", letters: "Oye cada letra a la inglesa, repítela tras el pitido y luego deletrea palabras reales." },
};
export const NO_REC: Record<"en" | "es", string> = { en: "🔒 No recordings kept", es: "🔒 No se guardan grabaciones" };
export const HOW_T: Record<"en" | "es", string> = { en: "How it works", es: "Cómo funciona" };
