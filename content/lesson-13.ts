import type { Lesson } from "@/lib/types";
import { stretch } from "@/lib/sentence-builder";

/**
 * Lesson 13 (Track B, the first of sentence architecture by ear): because, so, but. From choppy four-word sentences to
 * three ideas in one breath, grown out loud. 'cos, and linking across the connector.
 */
export const LESSON_13: Lesson = {
  id: "l13",
  module: 13,
  track: "grammar",
  grammarFocus: "because / so / but",
  title: "Because, so, but",
  titleEs: "Porque, así que, pero",
  goalEs: "Unir ideas en una sola frase, sin pausas largas: explicar por qué llegas tarde como un adulto en Londres.",
  minutes: 16,
  segments: [
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Empieza la segunda parte del curso: cómo se construyen las frases. Hoy llegas tarde al trabajo y tienes que explicar por qué." },
    { id: "rc1", kind: "recall", count: 2 },
    { id: "s02", kind: "say", voice: "b", lang: "en", text: "I'm late. Sorry. The train. It was late. Very late." },
    { id: "s03", kind: "say", voice: "guide", lang: "es", text: "Diego dice todo, pero a trozos. Suena nervioso. En inglés unimos con because, so y but, y lo decimos de un tirón." },
    { id: "s04", kind: "say", voice: "a", lang: "en", text: "Sorry I'm late, 'cos the train was really late." },
    { id: "s05", kind: "say", voice: "guide", lang: "es", text: "Escucha: 'because' en Londres suele ser 'cos', una sílaba. Y se pega a lo que viene." },
    {
      id: "p01",
      kind: "prompt",
      es: "Perdón por llegar tarde.",
      answers: [{ text: "Sorry I'm late" }],
      think: 2.5,
      tags: ["linking"],
      grow: stretch({ es: "Perdón por llegar tarde", en: "Sorry I'm late" }, [
        { es: "porque el tren llegó tarde", en: "because the train was late", street: "Sorry I'm late 'cos the train was late" },
        { es: ", así que he venido andando", en: "so I walked" },
        { es: ", pero ya estoy aquí", en: "but I'm here now" },
      ]),
    },
    { id: "r01", kind: "rhythm", chunk: "SORry i'm LATE 'cos the TRAIN was LATE", bpm: 92, tags: ["stress", "linking"] },
    { id: "s06", kind: "say", voice: "guide", lang: "es", text: "Ahora 'so': así que. Conecta la causa con lo que hiciste. Se dice rápido: s'." },
    { id: "p02", kind: "prompt", es: "Estaba cansado, así que me fui a casa.", answers: [{ text: "I was tired so I went home" }], think: 4, tags: ["linking", "tense"], twist: { es: "Llovía, así que cogí un taxi.", answers: [{ text: "It was raining so I got a taxi" }, { text: "It was raining so I took a taxi" }] } },
    { id: "p03", kind: "prompt", es: "No había leche, así que compré un poco.", answers: [{ text: "There wasn't any milk so I bought some" }, { text: "There was no milk so I bought some" }], think: 4.5, tags: ["linking", "dark-l", "th"] },
    { id: "s07", kind: "say", voice: "guide", lang: "es", text: "Y 'but', pero: casi sin vocal, b't. La fuerza va a lo que viene después." },
    { id: "p04", kind: "prompt", es: "Es caro, pero me encanta.", answers: [{ text: "It's expensive but I love it" }], think: 3.5, tags: ["e-before-s", "linking"] },
    {
      id: "p05",
      kind: "prompt",
      es: "Quería venir.",
      answers: [{ text: "I wanted to come" }],
      think: 2.5,
      tags: ["linking", "tense"],
      grow: stretch({ es: "Quería venir", en: "I wanted to come" }, [
        { es: ", pero estaba trabajando", en: "but I was working" },
        { es: ", así que no pude", en: "so I couldn't" },
        { es: "porque mi jefe me necesitaba", en: "because my boss needed me", street: "I wanted to come but I was working so I couldn't 'cos my boss needed me" },
      ]),
    },
    { id: "x01", kind: "xray", fast: "I wan'ed to come bu' I was workin'", slow: "I wanted – to come – but I was – working", full: "I wanted to come, but I was working.", es: "Quería venir, pero estaba trabajando.", tags: ["glottal-t", "linking"] },
    { id: "s08", kind: "say", voice: "local", lang: "en", text: "You're late again! What happened this time?" },
    { id: "p06", kind: "prompt", es: "Contesta: el autobús no llegó, así que vine andando, pero llamé.", answers: [{ text: "The bus didn't come so I walked but I called" }, { text: "The bus didn't turn up so I walked but I called" }], think: 5, tags: ["linking", "tense"] },
    { id: "rc2", kind: "recall", count: 2 },
    { id: "s09", kind: "say", voice: "guide", lang: "es", text: "Muy bien. Ya no hablas a trozos. Próximo: although, even though y unless, para los matices." },
  ],
};
