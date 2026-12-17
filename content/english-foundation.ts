import type { Lesson, Segment } from "@/lib/types";

/**
 * The English foundation, steps 4 to 7, mirroring the Spanish one (the owner, 17 Dec: "whatever we're doing for
 * learning Spanish has to be the same for learning English… step by step"). Short pieces, one idea a lesson, explained
 * in Spanish: want, need and have; being and going; questions, pointers and numbers; replies and repair phrases.
 * Steps 1–3 are the sounds and the alphabet; step 8 is Module 1.
 */
const g = (id: string, text: string): Segment => ({ id, kind: "say", voice: "guide", lang: "es", text });
const en = (id: string, text: string): Segment => ({ id, kind: "say", voice: "a", lang: "en", text });
const L = (id: string, title: string, titleEs: string, goalEs: string, minutes: number, segments: Segment[]): Lesson => ({ id, module: 0, track: "intro", title, titleEs, goalEs, minutes, segments });

export const ENF4 = L("enf4", "Want, need and have", "Querer, necesitar y tener", "I'd like, I need, I've got: tres piezas que cubren casi todo lo que necesitas el primer día.", 8, [
  g("s01", "Tres piezas. I'd like: quisiera, la forma educada de querer. I need: necesito. I've got: tengo. Escucha cada una."),
  en("s02", "I'd like. I need. I've got."),
  { id: "p01", kind: "prompt", es: "Quisiera agua.", answers: [{ text: "I'd like some water" }, { text: "I'd like water" }, { text: "I would like some water" }], think: 3, tags: ["polite", "glottal-t"], reset: "«I'd like»: la d casi no se oye, pero está. Mejor que «I want», que suena brusco." },
  { id: "p02", kind: "prompt", es: "Quisiera un café, por favor.", answers: [{ text: "I'd like a coffee please" }, { text: "I would like a coffee please" }], think: 4, tags: ["polite"] },
  { id: "p03", kind: "prompt", es: "Necesito ayuda.", answers: [{ text: "I need help" }], think: 3, tags: ["silent-h", "final-consonant"] },
  { id: "p04", kind: "prompt", es: "Necesito un taxi.", answers: [{ text: "I need a taxi" }], think: 3, tags: ["linking"] },
  { id: "p05", kind: "prompt", es: "Tengo una pregunta.", answers: [{ text: "I've got a question" }, { text: "I have a question" }], think: 4, tags: ["silent-h"], reset: "En Londres se dice mucho «I've got»: tengo." },
  { id: "p06", kind: "prompt", es: "Tengo una reserva.", answers: [{ text: "I've got a reservation" }, { text: "I have a reservation" }, { text: "I've got a booking" }, { text: "I have a booking" }], think: 4, tags: ["silent-h"] },
  { id: "p07", kind: "prompt", es: "No quiero azúcar.", answers: [{ text: "No sugar please" }, { text: "I don't want any sugar" }, { text: "I don't want sugar" }], think: 4, tags: ["polite"] },
  g("s03", "Listo. Tres piezas, y ya puedes pedir casi cualquier cosa."),
]);

export const ENF5 = L("enf5", "Being and going", "Ser, estar e ir", "I'm (soy y estoy, en una sola palabra) y I'm going (voy).", 9, [
  g("s01", "Buena noticia: en inglés, soy y estoy son lo mismo: I'm. Y voy es I'm going."),
  en("s02", "I'm. I'm going."),
  { id: "p01", kind: "prompt", es: "Soy Ana.", answers: [{ text: "I'm Ana" }, { text: "I am Ana" }, { text: "My name's Ana" }], think: 3, tags: ["linking"] },
  { id: "p02", kind: "prompt", es: "Soy de Colombia.", answers: [{ text: "I'm from Colombia" }, { text: "I am from Colombia" }], think: 3, tags: ["linking"] },
  { id: "p03", kind: "prompt", es: "Estoy aquí.", answers: [{ text: "I'm here" }, { text: "I am here" }], think: 3, tags: ["silent-h"] },
  { id: "p04", kind: "prompt", es: "Estoy en Londres.", answers: [{ text: "I'm in London" }, { text: "I am in London" }], think: 3, tags: ["schwa"] },
  { id: "p05", kind: "prompt", es: "Estoy bien.", answers: [{ text: "I'm fine" }, { text: "I'm good" }, { text: "I'm alright", street: true }], think: 3, tags: ["final-consonant"] },
  { id: "p06", kind: "prompt", es: "Voy a la estación.", answers: [{ text: "I'm going to the station" }], think: 4, tags: ["e-before-s", "schwa"] },
  { id: "p07", kind: "prompt", es: "Me voy a casa.", answers: [{ text: "I'm going home" }], think: 3, tags: ["silent-h"] },
  { id: "p08", kind: "prompt", es: "¿Dónde estás?", answers: [{ text: "Where are you" }], think: 3, tags: ["linking"], tune: "fall" },
  g("s03", "I'm para soy y para estoy, y I'm going para voy. Lo oirás todo el día."),
]);

export const ENF6 = L("enf6", "Questions, pointers and numbers", "Preguntas, señalar y números", "Where, what, how much; this, here, there; del uno al diez.", 9, [
  g("s01", "Palabras pequeñas que lo abren todo: where, dónde. What, qué. How much, cuánto. Luego this, esto; here, aquí; there, allí. Y los números."),
  en("s02", "Where? What? How much?"),
  { id: "p01", kind: "prompt", es: "¿Dónde?", answers: [{ text: "Where" }], think: 2, tags: ["linking"] },
  { id: "p02", kind: "prompt", es: "¿Qué es esto?", answers: [{ text: "What is this" }, { text: "What's this" }], think: 3, tags: ["th", "glottal-t"], reset: "«This»: la lengua entre los dientes, y que vibre." },
  { id: "p03", kind: "prompt", es: "¿Cuánto es?", answers: [{ text: "How much is it" }, { text: "How much is that" }], think: 3, tags: ["silent-h"] },
  { id: "p04", kind: "prompt", es: "Aquí.", answers: [{ text: "Here" }, { text: "Over here" }], think: 2, tags: ["silent-h"] },
  { id: "p05", kind: "prompt", es: "Allí.", answers: [{ text: "There" }, { text: "Over there" }], think: 2, tags: ["th"] },
  en("s03", "One, two, three, four, five."),
  { id: "p06", kind: "prompt", es: "Uno, dos, tres.", answers: [{ text: "One two three" }], think: 3, tags: ["th"] },
  { id: "p07", kind: "prompt", es: "Cuatro, cinco.", answers: [{ text: "Four five" }], think: 3, tags: ["final-consonant"] },
  en("s04", "Six, seven, eight, nine, ten."),
  { id: "p08", kind: "prompt", es: "Seis, siete, ocho.", answers: [{ text: "Six seven eight" }], think: 4, tags: ["final-consonant"] },
  { id: "p09", kind: "prompt", es: "Nueve, diez.", answers: [{ text: "Nine ten" }], think: 3, tags: ["final-consonant"] },
  { id: "p10", kind: "prompt", es: "Dos cafés, por favor.", answers: [{ text: "Two coffees please" }], think: 4, tags: ["final-s"] },
  g("s05", "Where, what, how much, y los números hasta el diez. Ya puedes preguntar, señalar y contar."),
]);

export const ENF7 = L("enf7", "Replies and repair phrases", "Respuestas y frases de rescate", "Yes, no, thanks; y las frases que te salvan: slower, again, I don't understand.", 8, [
  g("s01", "Respuestas cortas, y las frases que mantienen viva una conversación cuando te pierdes. Con ellas, nunca te quedas bloqueado."),
  { id: "p01", kind: "prompt", es: "Sí, por favor.", answers: [{ text: "Yes please" }], think: 2, tags: ["polite"] },
  { id: "p02", kind: "prompt", es: "No, gracias.", answers: [{ text: "No thanks" }, { text: "No thank you" }], think: 2, tags: ["th"] },
  { id: "p03", kind: "prompt", es: "Muchas gracias.", answers: [{ text: "Thank you very much" }, { text: "Thanks a lot" }, { text: "Cheers", street: true }], think: 3, tags: ["th", "b-v"] },
  { id: "p04", kind: "prompt", es: "No entiendo.", answers: [{ text: "I don't understand" }, { text: "Sorry I don't understand" }], think: 3, tags: ["final-consonant"] },
  { id: "p05", kind: "prompt", es: "Más despacio, por favor.", answers: [{ text: "Slower please" }, { text: "More slowly please" }, { text: "Could you speak more slowly please" }], think: 4, tags: ["polite", "e-before-s"] },
  { id: "p06", kind: "prompt", es: "Otra vez, por favor.", answers: [{ text: "Again please" }, { text: "Sorry could you say that again" }, { text: "Can you say that again please" }], think: 4, tags: ["polite"] },
  { id: "p07", kind: "prompt", es: "¿Hablas español?", answers: [{ text: "Do you speak Spanish" }], think: 3, tags: ["e-before-s"], tune: "rise" },
  { id: "p08", kind: "prompt", es: "¡Perdón!", answers: [{ text: "Sorry" }, { text: "Excuse me" }], think: 2, tags: ["polite"] },
  { id: "p09", kind: "prompt", es: "Vale, perfecto.", answers: [{ text: "OK perfect" }, { text: "Okay perfect" }, { text: "Lovely", street: true }, { text: "Great" }], think: 3, tags: ["final-consonant"] },
  g("s02", "Con estas frases ya estás listo para tu primera conversación: el módulo uno."),
]);

export const ENGLISH_FOUNDATION: Lesson[] = [ENF4, ENF5, ENF6, ENF7];
