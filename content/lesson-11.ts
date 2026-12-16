import type { Lesson } from "@/lib/types";

/**
 * Lesson 11: telling a story. After the match, in the pub: So I was…, and then…, I was like…, anyway. Past chains,
 * linking, and the rise and fall that keeps a listener with you.
 */
export const LESSON_11: Lesson = {
  id: "l11",
  module: 11,
  title: "Telling a story",
  titleEs: "Contar una historia",
  goalEs: "Contar lo que te pasó con el ritmo de Londres: empezar, encadenar y terminar una historia sin perder a nadie.",
  minutes: 18,
  segments: [
    { id: "sx1", kind: "sfx", sound: "pub" },
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Después del partido, en el pub. Tus amigos te preguntan qué te pasó, porque llegaste tarde. Hoy cuentas historias." },
    { id: "rc1", kind: "recall", count: 2 },
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "Una historia en Londres casi siempre empieza igual: So I was… Así que yo estaba… Con 'was' muy corto: wəz." },
    { id: "p01", kind: "prompt", es: "Pues yo estaba en el metro…", answers: [{ text: "So I was on the Tube" }], think: 3, tags: ["schwa", "linking"] },
    { id: "s03", kind: "say", voice: "guide", lang: "es", text: "Para encadenar: and then… y entonces. Se pega: an' then." },
    {
      id: "p02",
      kind: "prompt",
      es: "Pues yo estaba en el metro, y entonces se paró.",
      answers: [{ text: "So I was on the Tube and then it stopped" }],
      think: 4,
      tags: ["tense", "linking", "final-consonant"],
      grow: [
        { es: "…y entonces se paró en medio del túnel.", answers: [{ text: "So I was on the Tube and then it stopped in the middle of the tunnel" }] },
        { es: "…y entonces se paró en medio del túnel durante veinte minutos.", answers: [{ text: "So I was on the Tube and then it stopped in the middle of the tunnel for twenty minutes" }] },
      ],
    },
    { id: "s04", kind: "say", voice: "guide", lang: "es", text: "Fíjate en 'stopped': suena «stopt», una sola sílaba. Nada de «stop-ed»." },
    { id: "p03", kind: "prompt", es: "Esperé y esperé.", answers: [{ text: "I waited and waited" }], think: 3, tags: ["tense", "linking"] },
    { id: "s05", kind: "say", voice: "guide", lang: "es", text: "Y para contar lo que pensabas o dijiste, en Londres: I was like… Yo en plan…" },
    { id: "s06", kind: "say", voice: "a", lang: "en", text: "And I was like, are you serious?" },
    { id: "p04", kind: "prompt", es: "Y yo en plan: ¿en serio?", answers: [{ text: "And I was like are you serious" }, { text: "I was like are you serious" }], think: 3.5, tags: ["linking", "schwa"], tune: "rise" },
    { id: "r01", kind: "rhythm", chunk: "and i was LIKE, are you SERious", bpm: 90, tags: ["stress", "schwa"] },
    { id: "s07", kind: "say", voice: "guide", lang: "es", text: "Para volver al hilo o terminar: anyway… En fin. La voz baja: se acabó la historia." },
    { id: "p05", kind: "prompt", es: "En fin, llegué al final de la primera parte.", answers: [{ text: "Anyway I got here at the end of the first half" }, { text: "Anyway I arrived at the end of the first half" }], think: 4.5, tags: ["linking", "th"], tune: "fall" },
    { id: "s08", kind: "say", voice: "b", lang: "en", text: "So I am in the Tube, and then it stops, and I wait…" },
    { id: "s09", kind: "say", voice: "guide", lang: "es", text: "Diego cuenta en presente, como en español. Se entiende, pero en Londres la historia va en pasado: I was, it stopped, I waited." },
    { id: "p06", kind: "prompt", es: "Cuéntalo entero: estaba en el metro, se paró, esperé veinte minutos, y yo en plan: ¿en serio?", answers: [{ text: "So I was on the Tube and then it stopped and I waited twenty minutes and I was like are you serious" }, { text: "I was on the Tube it stopped I waited twenty minutes and I was like are you serious" }], think: 7, tags: ["tense", "linking"] },
    { id: "s10", kind: "say", voice: "local", lang: "en", text: "No way! Twenty minutes? That's a nightmare, mate." },
    { id: "d01", kind: "decode", fast: "Tha's a nigh'mare, mate.", answers: [{ text: "That's a nightmare mate" }, { text: "That's a nightmare" }], es: "Eso es una pesadilla, tío.", tags: ["glottal-t", "th"] },
    { id: "s11", kind: "say", voice: "guide", lang: "es", text: "Y cuando tu amigo cuenta algo, reacciona. No way! ¡No puede ser! You're joking! ¡Estás de broma!" },
    { id: "p07", kind: "prompt", es: "Reacciona: ¡no puede ser! ¿Y qué hiciste?", answers: [{ text: "No way what did you do" }, { text: "No way so what did you do" }], think: 3, tags: ["linking"], tune: "fall" },
    { id: "pr1", kind: "pair", a: { en: "I walked home", es: "volví a casa andando" }, b: { en: "I work at home", es: "trabajo en casa" }, tags: ["tense", "silent-letter"] },
    { id: "rc2", kind: "recall", count: 2 },
    { id: "s12", kind: "say", voice: "guide", lang: "es", text: "Muy bien. Ya cuentas historias con ritmo. Próximo: la simulación final, una noche por Brixton." },
  ],
};
