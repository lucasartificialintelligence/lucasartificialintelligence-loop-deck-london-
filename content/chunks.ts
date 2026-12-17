import type { Lesson } from "@/lib/types";

/**
 * The English building blocks, before the first conversation (the beginner path, 17 Dec): small pieces a Spanish
 * speaker can combine straight away. Hello, my name is, I'd like, I need, I've got, where's, is there, numbers, thanks,
 * I don't understand. Short, slow, one at a time.
 */
export const CHUNKS: Lesson = {
  id: "chunks",
  module: 0,
  track: "intro",
  title: "Building blocks",
  titleEs: "Bloques básicos",
  goalEs: "Las piezas pequeñas que usarás en todo: hola, me llamo, quisiera, necesito, ¿dónde está?, los números y gracias.",
  minutes: 8,
  segments: [
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Bloques básicos. Frases cortas que podrás juntar para decir casi todo. Despacio, una cada vez." },
    { id: "p01", kind: "prompt", es: "Hola.", answers: [{ text: "Hello" }, { text: "Hi" }, { text: "Hiya", street: true }], think: 3, tags: ["silent-h"], reset: "La h de «hello» se oye: un soplo de aire, como empañar un cristal." },
    { id: "p02", kind: "prompt", es: "Me llamo Ana.", answers: [{ text: "My name is Ana" }, { text: "My name's Ana" }, { text: "I'm Ana" }], think: 4, tags: ["linking"] },
    { id: "p03", kind: "prompt", es: "Quisiera un café, por favor.", answers: [{ text: "I'd like a coffee please" }, { text: "Can I have a coffee please" }, { text: "Could I have a coffee please" }], think: 5, tags: ["polite", "silent-h"] },
    { id: "p04", kind: "prompt", es: "Necesito ayuda.", answers: [{ text: "I need help" }], think: 3, tags: ["silent-h", "final-consonant"] },
    { id: "p05", kind: "prompt", es: "Tengo una pregunta.", answers: [{ text: "I have a question" }, { text: "I've got a question" }], think: 4, tags: ["silent-h"] },
    { id: "p06", kind: "prompt", es: "¿Dónde está el baño?", answers: [{ text: "Where is the toilet" }, { text: "Where's the toilet" }, { text: "Where is the bathroom" }, { text: "Where's the loo", street: true }], think: 4, tags: ["th"], tune: "fall" },
    { id: "p07", kind: "prompt", es: "¿Hay wifi?", answers: [{ text: "Is there wifi" }, { text: "Is there any wifi" }, { text: "Have you got wifi" }], think: 3, tags: ["th"], tune: "rise" },
    { id: "p08", kind: "prompt", es: "Uno, dos, tres.", answers: [{ text: "One two three" }], think: 3, tags: ["th"], reset: "«Three»: la lengua entre los dientes, y sopla. No «tri»." },
    { id: "p09", kind: "prompt", es: "Gracias.", answers: [{ text: "Thank you" }, { text: "Thanks" }, { text: "Cheers", street: true }], think: 2, tags: ["th"] },
    { id: "p10", kind: "prompt", es: "No entiendo. Más despacio, por favor.", answers: [{ text: "I don't understand. Slower please" }, { text: "I don't understand. More slowly please" }, { text: "Sorry I don't understand. Slower please" }], think: 6, tags: ["polite", "final-consonant"] },
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "Listo. Con estas piezas ya puedes empezar tu primera conversación: el módulo uno." },
  ],
};
