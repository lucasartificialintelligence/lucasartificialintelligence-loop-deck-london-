import type { Lesson } from "@/lib/types";
import { contrast, gauntlet } from "@/lib/sentence-builder";

/**
 * Track C: the labs. Six to eight minutes each, dropped into whenever: one sound, one habit or one listening skill,
 * drilled hard. Same player, same earphones.
 */

const lab = (id: string, title: string, titleEs: string, goalEs: string, minutes: number, segments: Lesson["segments"], bed?: Lesson["bed"]): Lesson => ({ id, module: 0, track: "lab", title, titleEs, goalEs, minutes, segments, ...(bed ? { bed } : {}) });

/** Habit traps: rapid-fire prompts built to trip the Spanish-speaker habits, less thinking time each. */
export const LAB_TRAPS = lab(
  "lab-traps",
  "Habit-trap gauntlet",
  "Trampas del español",
  "Doce frases seguidas diseñadas para hacerte caer en los errores típicos (la edad, la e delante de la s, la -s, los tiempos). Cada vez, menos tiempo para pensar.",
  7,
  [
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Laboratorio de trampas. Doce frases rápidas, cada una con una trampa del español. Cada vez tendrás menos tiempo. Vamos." },
    ...gauntlet("t", [
      { es: "Tengo treinta años.", en: "I'm thirty", tag: "age", said: "I have thirty years", fix: "En inglés eres tu edad: I'm thirty." },
      { es: "Hablo español.", en: "I speak Spanish", tag: "e-before-s", said: "I espeak Espanish", fix: "Ni una e delante: speak, Spanish." },
      { es: "Ella trabaja en un hospital.", en: "She works in a hospital", tag: "final-s", said: "She work in a hospital", fix: "She works, con -s." },
      { es: "Estudio inglés.", en: "I study English", tag: "e-before-s" },
      { es: "Trabajo aquí desde hace dos años.", en: "I've worked here for two years", street: "I've been working here for two years", tag: "tense", said: "I work here since two years", fix: "Algo que empezó y sigue: I've worked here for two years." },
      { es: "Él vive en Londres.", en: "He lives in London", tag: "final-s" },
      { es: "Estuve en Madrid el año pasado.", en: "I was in Madrid last year", tag: "tense", said: "I have been in Madrid last year", fix: "Con 'el año pasado', pasado simple: I was." },
      { es: "Creo que sí.", en: "I think so", tag: "th", said: "I tink so", fix: "La lengua entre los dientes: th-ink." },
      { es: "Tengo hambre.", en: "I'm hungry", tag: "silent-h", said: "I have hungry", fix: "Hambre, sed, frío: con 'I'm'. I'm hungry." },
      { es: "Es importante.", en: "It's important", tag: "final-s", said: "Is important", fix: "Siempre con 'it': it's important." },
      { es: "Nunca he estado en Escocia.", en: "I've never been to Scotland", tag: "e-before-s" },
      { es: "Tiene veinticinco años y vive sola.", en: "She's twenty five and she lives on her own", street: "She's 25 and lives on her own", tag: "age" },
    ]),
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "Fin del laboratorio. Repítelo dentro de unos días: verás cómo caes menos." },
  ],
);

/** What did they just say? London reductions, decoded into plain English. */
export const LAB_DECODE = lab(
  "lab-decode",
  "What did you just hear?",
  "¿Qué acaba de decir?",
  "Ocho frases de Londres a velocidad real: tú dices lo que significan en inglés normal. Entrena el oído para lo que no viene en los libros.",
  7,
  [
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Laboratorio de oído. Vas a oír frases de Londres como las dicen de verdad. Tú, después del sonido, dilas en inglés normal, completo." },
    { id: "d01", kind: "decode", fast: "Wotcha gonna do?", answers: [{ text: "What are you going to do" }, { text: "What are you gonna do" }], es: "¿Qué vas a hacer?", tags: ["gonna", "linking"] },
    { id: "d02", kind: "decode", fast: "Y'alrigh'?", answers: [{ text: "Are you alright" }, { text: "You alright" }], es: "¿Qué tal? (es un saludo, no una pregunta sobre tu salud)", tags: ["glottal-t", "linking"] },
    { id: "d03", kind: "decode", fast: "Didja ge' i'?", answers: [{ text: "Did you get it" }], es: "¿Lo conseguiste? / ¿Lo entendiste?", tags: ["glottal-t", "linking"] },
    { id: "d04", kind: "decode", fast: "Gimme a sec.", answers: [{ text: "Give me a second" }, { text: "Give me a sec" }], es: "Dame un segundo.", tags: ["linking"] },
    { id: "d05", kind: "decode", fast: "Dunno, mate.", answers: [{ text: "I don't know mate" }, { text: "I don't know" }], es: "No sé, tío.", tags: ["schwa"] },
    { id: "d06", kind: "decode", fast: "Wanna grab a coffee?", answers: [{ text: "Do you want to grab a coffee" }, { text: "Do you wanna grab a coffee" }, { text: "Do you want to get a coffee" }], es: "¿Quieres tomar un café?", tags: ["wanna"] },
    { id: "d07", kind: "decode", fast: "Lemme see.", answers: [{ text: "Let me see" }], es: "A ver, déjame ver.", tags: ["linking"] },
    { id: "d08", kind: "decode", fast: "Gotta go, see ya.", answers: [{ text: "I've got to go see you" }, { text: "I've got to go see you later" }, { text: "I have to go see you" }], es: "Me tengo que ir, nos vemos.", tags: ["glottal-t"] },
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "Muy bien. Cuanto más oyes esto, menos te asusta la calle." },
  ],
);

/** The same decoding, over a café's noise: listening when you can't hear properly. */
export const LAB_NOISE = lab(
  "lab-noise",
  "Street noise survival",
  "Sobrevivir con ruido",
  "Lo que te dicen en un café lleno, con el ruido de fondo de verdad. Dilo en inglés normal.",
  6,
  [
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Ahora con ruido de café. Escucha bien y di lo que te han dicho, en inglés normal." },
    { id: "d01", kind: "decode", fast: "Ea' in or take away?", answers: [{ text: "Eat in or take away" }], es: "¿Para tomar aquí o para llevar?", tags: ["glottal-t"] },
    { id: "d02", kind: "decode", fast: "Anythin' else for ya?", answers: [{ text: "Anything else for you" }, { text: "Anything else" }], es: "¿Algo más?", tags: ["final-consonant"] },
    { id: "d03", kind: "decode", fast: "Sorry, we're ou' of oa'.", answers: [{ text: "Sorry we're out of oat" }, { text: "Sorry we're out of oat milk" }], es: "Lo siento, no nos queda leche de avena.", tags: ["glottal-t", "linking"] },
    { id: "d04", kind: "decode", fast: "Tha's four fifty.", answers: [{ text: "That's four fifty" }, { text: "That's four pounds fifty" }], es: "Son cuatro cincuenta.", tags: ["glottal-t", "th"] },
    { id: "d05", kind: "decode", fast: "Can I ge' a name for tha'?", answers: [{ text: "Can I get a name for that" }], es: "¿Me das un nombre para el pedido?", tags: ["glottal-t"] },
    { id: "d06", kind: "decode", fast: "I'll bring i' over.", answers: [{ text: "I'll bring it over" }], es: "Te lo llevo a la mesa.", tags: ["glottal-t", "dark-l"] },
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "Hecho. Con el ruido de verdad, todo esto suena todavía más rápido. Ya lo tienes en el oído." },
  ],
  "cafe",
);

/** The five times English cares about, by ear: habit, right now, finished, linked to now, used to. */
export const LAB_TENSES = lab(
  "lab-tenses",
  "I work, I'm working, I worked, I've worked, I used to work",
  "Siempre, ahora, terminado, todavía importa, antes",
  "Dos verbos por los cinco tiempos que importan en inglés, sin nombres de gramática: oyes cuándo pasa y lo dices.",
  8,
  [
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Laboratorio de tiempos. Sin gramática: antes de cada frase te digo cuándo pasa. Siempre, ahora mismo, terminado, todavía importa, o antes sí y ahora no." },
    ...contrast("w", [
      { form: "habit", es: "Trabajo en un café.", en: "I work in a café" },
      { form: "now", es: "Hoy estoy trabajando desde casa.", en: "I'm working from home today" },
      { form: "finished", es: "Trabajé allí en 2022.", en: "I worked there in 2022" },
      { form: "linked", es: "He trabajado en tres cafés.", en: "I've worked in three cafés" },
      { form: "usedTo", es: "Antes trabajaba de noche.", en: "I used to work nights", street: "I used to work at night" },
    ]),
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "Ahora con vivir." },
    ...contrast("l", [
      { form: "habit", es: "Vivo en Brixton.", en: "I live in Brixton" },
      { form: "now", es: "Ahora estoy viviendo con unos amigos.", en: "I'm living with some friends at the moment", street: "I'm living with friends at the moment" },
      { form: "finished", es: "Viví en Madrid cinco años.", en: "I lived in Madrid for five years" },
      { form: "linked", es: "Vivo aquí desde marzo.", en: "I've lived here since March", street: "I've been living here since March" },
      { form: "usedTo", es: "Antes vivía con mis padres.", en: "I used to live with my parents" },
    ]),
    { id: "s03", kind: "say", voice: "guide", lang: "es", text: "El truco: con un cuándo terminado, 'I worked'. Sin cuándo, o hasta ahora, 'I've worked'. Lo repasamos en otra lección." },
  ],
);

/** Schwa and the swallowed words: the small words shrink so the big ones can land. */
export const LAB_SCHWA = lab(
  "lab-schwa",
  "Schwa and swallowed words",
  "Las palabras que se tragan",
  "En inglés las palabras pequeñas (a, of, and, to, for, can) casi desaparecen. Así suenan las grandes. Con ritmo.",
  7,
  [
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Laboratorio de la vocal perezosa, la schwa: un sonido corto y relajado, como 'ə'. Las palabras pequeñas se la quedan." },
    { id: "x01", kind: "xray", fast: "a cuppa tea", slow: "a – cup of – tea", full: "A cup of tea.", es: "Una taza de té.", tags: ["schwa", "linking"] },
    { id: "p01", kind: "prompt", es: "Una taza de té.", answers: [{ text: "A cup of tea" }, { text: "A cuppa tea", street: true }], think: 3, tags: ["schwa", "linking"] },
    { id: "r01", kind: "rhythm", chunk: "a CUP of TEA", bpm: 84, tags: ["schwa", "stress"] },
    { id: "p02", kind: "prompt", es: "Pan con mantequilla.", answers: [{ text: "Bread and butter" }], think: 3, tags: ["schwa", "glottal-t"] },
    { id: "r02", kind: "rhythm", chunk: "BREAD and BUTter", bpm: 84, tags: ["schwa", "stress"] },
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "'Can' en una frase casi desaparece: I c'n go. Pero 'can't' se oye entero: I CAN'T go." },
    { id: "p03", kind: "prompt", es: "Puedo ir a las tiendas.", answers: [{ text: "I can go to the shops" }], think: 3.5, tags: ["schwa", "final-s"] },
    { id: "r03", kind: "rhythm", chunk: "i can GO to the SHOPS", bpm: 88, tags: ["schwa", "stress"] },
    { id: "p04", kind: "prompt", es: "No puedo ir.", answers: [{ text: "I can't go" }], think: 2.5, tags: ["stress", "glottal-t"] },
    { id: "p05", kind: "prompt", es: "De dos a cinco.", answers: [{ text: "From two to five" }], think: 3, tags: ["schwa"] },
    { id: "r04", kind: "rhythm", chunk: "from TWO to FIVE", bpm: 84, tags: ["schwa", "stress"] },
    { id: "p06", kind: "prompt", es: "Es para ti.", answers: [{ text: "It's for you" }], think: 2.5, tags: ["schwa", "final-s"] },
    { id: "s03", kind: "say", voice: "guide", lang: "es", text: "Eso es el ritmo de Londres: las pequeñas, rápidas y flojas; las grandes, en el golpe." },
  ],
);

/** The London t and the final consonants Spanish drops. */
export const LAB_GLOTTAL = lab(
  "lab-glottal",
  "The London t and final consonants",
  "La t de Londres y las consonantes finales",
  "La t que se corta en la garganta (wa'er, be'er) y las consonantes del final que el español se come.",
  7,
  [
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Laboratorio de la t de Londres. En medio o al final de la palabra, muchos londinenses cortan la t en la garganta: wa'er, be'er, a bi'." },
    { id: "x01", kind: "xray", fast: "a lo' of wa'er", slow: "a lot – of – water", full: "A lot of water.", es: "Mucha agua.", tags: ["glottal-t", "linking"] },
    { id: "p01", kind: "prompt", es: "Agua, por favor.", answers: [{ text: "Water please" }, { text: "Some water please" }], think: 2.5, tags: ["glottal-t"] },
    { id: "p02", kind: "prompt", es: "Un poco mejor.", answers: [{ text: "A bit better" }, { text: "A little better" }], think: 2.5, tags: ["glottal-t"] },
    { id: "r01", kind: "rhythm", chunk: "a LOT of WAter", bpm: 86, tags: ["glottal-t", "stress"] },
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "Ahora al revés: las consonantes del final que el español no tiene. Need it, good idea, I've got it. Que se oigan." },
    { id: "p03", kind: "prompt", es: "Lo necesito.", answers: [{ text: "I need it" }], think: 2.5, tags: ["final-consonant", "linking"] },
    { id: "p04", kind: "prompt", es: "Buena idea.", answers: [{ text: "Good idea" }], think: 2.5, tags: ["final-consonant", "linking"] },
    { id: "p05", kind: "prompt", es: "¿Lo tienes?", answers: [{ text: "Have you got it" }, { text: "You got it", street: true }], think: 3, tags: ["glottal-t", "linking"], tune: "rise" },
    { id: "p06", kind: "prompt", es: "Salgo a las ocho.", answers: [{ text: "I go out at eight" }, { text: "I'm going out at eight" }], think: 3, tags: ["glottal-t", "linking"] },
    { id: "d01", kind: "decode", fast: "Pu' i' over there.", answers: [{ text: "Put it over there" }], es: "Ponlo ahí.", tags: ["glottal-t"] },
    { id: "s03", kind: "say", voice: "guide", lang: "es", text: "Tú no tienes que cortar la t si no quieres: con entenderla basta. Pero las consonantes finales, siempre." },
  ],
);

/** Th, both sounds, and the cognates Spanish speakers already own. */
export const LAB_TH = lab(
  "lab-th",
  "Th, and the words you already know",
  "La th y las palabras que ya sabes",
  "La lengua entre los dientes: think, three, Thursday, this, that. Y las palabras que se parecen al español, con su acento inglés.",
  7,
  [
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Laboratorio de la th. Pon la punta de la lengua entre los dientes y sopla. Sin voz: think, three. Con voz: this, that." },
    { id: "p01", kind: "prompt", es: "Tres.", answers: [{ text: "Three" }], think: 2, tags: ["th"], mistake: { said: "Tree", fix: "Tree es árbol. La lengua entre los dientes: three." } },
    { id: "p02", kind: "prompt", es: "Treinta y tres.", answers: [{ text: "Thirty three" }, { text: "33" }], think: 2.5, tags: ["th"] },
    { id: "p03", kind: "prompt", es: "Creo que es el jueves.", answers: [{ text: "I think it's on Thursday" }, { text: "I think it's Thursday" }], think: 3.5, tags: ["th", "final-s"] },
    { id: "p04", kind: "prompt", es: "Esto y eso.", answers: [{ text: "This and that" }], think: 2.5, tags: ["th", "schwa"] },
    { id: "p05", kind: "prompt", es: "Gracias por todo.", answers: [{ text: "Thanks for everything" }, { text: "Thank you for everything" }], think: 3, tags: ["th"] },
    { id: "r01", kind: "rhythm", chunk: "THANKS for EVerything", bpm: 84, tags: ["th", "stress"] },
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "Y las palabras parecidas: -ción es -tion, -dad es -ty, -mente es -ly. Ya las conoces, solo cambia el acento." },
    { id: "p06", kind: "prompt", es: "Es una situación difícil.", answers: [{ text: "It's a difficult situation" }], think: 3.5, tags: ["cognate", "stress"] },
    { id: "p07", kind: "prompt", es: "La universidad es una oportunidad.", answers: [{ text: "University is an opportunity" }, { text: "The university is an opportunity" }], think: 4, tags: ["cognate", "th"] },
    { id: "p08", kind: "prompt", es: "Probablemente el jueves.", answers: [{ text: "Probably on Thursday" }, { text: "Probably Thursday" }], think: 3, tags: ["cognate", "th"] },
    { id: "s03", kind: "say", voice: "guide", lang: "es", text: "Bien hecho. La th se cansa al principio: repite este laboratorio unos días seguidos." },
  ],
);

export const LABS: Lesson[] = [LAB_TRAPS, LAB_DECODE, LAB_NOISE, LAB_TENSES, LAB_SCHWA, LAB_GLOTTAL, LAB_TH];
