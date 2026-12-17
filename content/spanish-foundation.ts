import type { EsLesson, EsSegment } from "@/lib/spanish";

/**
 * The Spanish foundation, steps 4 to 7 (Gemini's review, 17 Dec: build "Lego blocks" before full conversations).
 * Short pieces, one idea a lesson, said slowly: want, need and have; being and going; questions, pointers and numbers;
 * replies and repair phrases. Steps 1–3 are the sounds and the alphabet (lib/sounds.ts, lib/alphabet.ts); step 8 is the
 * first guided conversation, Lesson 1 (content/spanish.ts).
 */
const g = (id: string, text: string): EsSegment => ({ id, kind: "say", lang: "en", text });
const es = (id: string, text: string): EsSegment => ({ id, kind: "say", lang: "es", text });

export const FOUNDATION_4: EsLesson = {
  id: "esf4",
  module: 0,
  title: "Want, need and have",
  goal: "Quiero, necesito, tengo: three verbs that cover most of what you'll need on day one.",
  minutes: 8,
  segments: [
    g("s01", "Three building blocks. Quiero: I want. Necesito: I need. Tengo: I have. Listen to each one."),
    es("s02", "Quiero. Necesito. Tengo."),
    { id: "p01", kind: "prompt", cue: "I want.", answers: ["Quiero"], think: 3 },
    { id: "p02", kind: "prompt", cue: "I want water.", tip: "Water is agua.", answers: ["Quiero agua"], think: 3 },
    { id: "p03", kind: "prompt", cue: "I need help.", tip: "Help is ayuda.", answers: ["Necesito ayuda"], think: 4 },
    { id: "p04", kind: "prompt", cue: "I need a taxi.", answers: ["Necesito un taxi"], think: 4 },
    { id: "p05", kind: "prompt", cue: "I have a question.", tip: "A question is una pregunta.", answers: ["Tengo una pregunta"], think: 4 },
    { id: "p06", kind: "prompt", cue: "I have a reservation.", tip: "Una reserva.", answers: ["Tengo una reserva"], think: 4 },
    { id: "p07", kind: "prompt", cue: "I don't want sugar.", tip: "Put no in front: no quiero. Sugar is azúcar.", answers: ["No quiero azúcar"], think: 4 },
    { id: "p08", kind: "prompt", cue: "I want a coffee, please.", answers: ["Quiero un café, por favor"], think: 4 },
    g("s03", "That's it. Three verbs, and you can already ask for almost anything."),
  ],
};

export const FOUNDATION_5: EsLesson = {
  id: "esf5",
  module: 0,
  title: "Being and going",
  goal: "Soy and estoy (who you are, and where or how you are), and voy (I'm going).",
  minutes: 9,
  segments: [
    g("s01", "Spanish has two ways to say 'I am'. Soy is who you are: your name, your country, your job. Estoy is where you are, or how you are right now. And voy means I'm going."),
    es("s02", "Soy. Estoy. Voy."),
    { id: "p01", kind: "prompt", cue: "I'm Sam.", tip: "Who you are: soy.", answers: ["Soy Sam"], think: 3 },
    { id: "p02", kind: "prompt", cue: "I'm English.", tip: "A woman says inglesa.", answers: ["Soy inglés", "Soy inglesa"], think: 3 },
    { id: "p03", kind: "prompt", cue: "I'm here.", tip: "Where you are: estoy. Here is aquí.", answers: ["Estoy aquí"], think: 3 },
    { id: "p04", kind: "prompt", cue: "I'm in London.", answers: ["Estoy en Londres"], think: 3 },
    { id: "p05", kind: "prompt", cue: "I'm fine.", tip: "How you are: estoy. Fine is bien.", answers: ["Estoy bien"], think: 3 },
    { id: "p06", kind: "prompt", cue: "I'm going to the station.", tip: "To the is a la.", answers: ["Voy a la estación"], think: 4 },
    { id: "p07", kind: "prompt", cue: "I'm going home.", tip: "Home is casa: voy a casa.", answers: ["Voy a casa"], think: 3 },
    { id: "p08", kind: "prompt", cue: "Where are you?", tip: "Estás: you are, where.", answers: ["¿Dónde estás?"], think: 3 },
    g("s03", "Soy for who, estoy for where and how. You'll hear both all day."),
  ],
};

export const FOUNDATION_6: EsLesson = {
  id: "esf6",
  module: 0,
  title: "Questions, pointers and numbers",
  goal: "Where, what, how much; this and that, here and there; one to ten.",
  minutes: 9,
  segments: [
    g("s01", "Small words that unlock everything: dónde, where. Qué, what. Cuánto, how much. Then esto, this; aquí, here; allí, there. And numbers."),
    es("s02", "¿Dónde? ¿Qué? ¿Cuánto?"),
    { id: "p01", kind: "prompt", cue: "Where?", answers: ["¿Dónde?"], think: 2 },
    { id: "p02", kind: "prompt", cue: "What is this?", answers: ["¿Qué es esto?"], think: 3 },
    { id: "p03", kind: "prompt", cue: "How much is it?", answers: ["¿Cuánto es?", "¿Cuánto cuesta?"], think: 3 },
    { id: "p04", kind: "prompt", cue: "Here.", answers: ["Aquí"], think: 2 },
    { id: "p05", kind: "prompt", cue: "Over there.", answers: ["Allí", "Allá", "Ahí"], think: 2 },
    es("s03", "Uno, dos, tres, cuatro, cinco."),
    { id: "p06", kind: "prompt", cue: "One, two, three.", answers: ["Uno, dos, tres"], think: 3 },
    { id: "p07", kind: "prompt", cue: "Four, five.", answers: ["Cuatro, cinco"], think: 3 },
    es("s04", "Seis, siete, ocho, nueve, diez."),
    { id: "p08", kind: "prompt", cue: "Six, seven, eight.", answers: ["Seis, siete, ocho"], think: 4 },
    { id: "p09", kind: "prompt", cue: "Nine, ten.", answers: ["Nueve, diez"], think: 3 },
    { id: "p10", kind: "prompt", cue: "Two coffees, please.", tip: "Coffees: cafés.", answers: ["Dos cafés, por favor"], think: 4 },
    g("s05", "Dónde, qué, cuánto, and the numbers to ten. Now you can ask, point and count."),
  ],
};

export const FOUNDATION_7: EsLesson = {
  id: "esf7",
  module: 0,
  title: "Replies and repair phrases",
  goal: "Yes, no, thank you; and the phrases that rescue you: slower, again, I don't understand.",
  minutes: 8,
  segments: [
    g("s01", "Short replies, and the phrases that keep a conversation going when you're lost. These matter most: with them, you never get stuck."),
    { id: "p01", kind: "prompt", cue: "Yes, please.", answers: ["Sí, por favor"], think: 2 },
    { id: "p02", kind: "prompt", cue: "No, thank you.", answers: ["No, gracias"], think: 2 },
    { id: "p03", kind: "prompt", cue: "Thank you very much.", answers: ["Muchas gracias"], think: 3 },
    { id: "p04", kind: "prompt", cue: "I don't understand.", answers: ["No entiendo", "No lo entiendo"], think: 3 },
    { id: "p05", kind: "prompt", cue: "More slowly, please.", answers: ["Más despacio, por favor"], think: 3 },
    { id: "p06", kind: "prompt", cue: "Again, please.", tip: "Otra vez: one more time.", answers: ["Otra vez, por favor", "Otra vez por favor", "Repite, por favor"], think: 3 },
    { id: "p07", kind: "prompt", cue: "Do you speak English?", answers: ["¿Hablas inglés?", "¿Habla inglés?"], think: 3 },
    { id: "p08", kind: "prompt", cue: "Sorry!", tip: "Perdón, or lo siento.", answers: ["Perdón", "Lo siento", "Perdona"], think: 2 },
    { id: "p09", kind: "prompt", cue: "OK, perfect.", answers: ["Vale, perfecto", "Muy bien, perfecto"], think: 3 },
    g("s02", "With these, you're ready for your first real conversation: a coffee near the station."),
  ],
};

export const FOUNDATION_LESSONS: EsLesson[] = [FOUNDATION_4, FOUNDATION_5, FOUNDATION_6, FOUNDATION_7];

/** The eight steps, in order, for the Spanish home page and the beginner path. */
export const FOUNDATION_STEPS: { n: number; title: string; href: string; note: string }[] = [
  { n: 1, title: "Vowels and rhythm", href: "/sounds/es/1", note: "The five pure vowels, then stress and the accent mark (two short sessions)." },
  { n: 2, title: "Tricky consonants", href: "/sounds/es/3", note: "r and rr, j, silent h, ll, ñ, c, qu and gu; soft b, v and d, and linking (three sessions)." },
  { n: 3, title: "The alphabet and accent marks", href: "/alphabet/es/1", note: "Every letter, how it maps to sound, so you can read any word out loud." },
  { n: 4, title: "Want, need and have", href: "/spanish/esf4", note: "Quiero, necesito, tengo." },
  { n: 5, title: "Being and going", href: "/spanish/esf5", note: "Soy, estoy, voy." },
  { n: 6, title: "Questions, pointers and numbers", href: "/spanish/esf6", note: "Dónde, qué, cuánto; aquí, allí; one to ten." },
  { n: 7, title: "Replies and repair phrases", href: "/spanish/esf7", note: "Sí, no, gracias; más despacio, otra vez, no entiendo." },
  { n: 8, title: "First conversation: a coffee near the station", href: "/spanish/es01", note: "Everything together, in one guided exchange." },
];
