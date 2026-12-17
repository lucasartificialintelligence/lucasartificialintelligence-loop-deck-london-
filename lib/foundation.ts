/**
 * The foundation, the same eight steps in both directions (the owner, 17 Dec: "whatever we're doing for learning
 * Spanish has to be the same for learning English, step by step"): sounds and letters (1–3), building blocks (4–7),
 * then the first conversation (8). Each step says what you get and how long it takes, and knows when it's done from
 * what's saved on the phone: a finished sound or alphabet session, or answers in a lesson.
 */
import type { AlphaLang } from "./alphabet";

export type Stage = "letters" | "blocks" | "talk";
export type FStep = { n: number; stage: Stage; title: string; note: string; meta: string; href: string; done: { sessions?: string[]; lesson?: string } };

export const STAGES: Record<AlphaLang, Record<Stage, string>> = {
  es: { letters: "Sounds and letters", blocks: "Building blocks", talk: "First real conversation" },
  en: { letters: "Sonidos y letras", blocks: "Bloques básicos", talk: "Primera conversación" },
};

export const FOUNDATION: Record<AlphaLang, FStep[]> = {
  es: [
    { n: 1, stage: "letters", title: "Vowels and rhythm", note: "The five pure vowels, then stress and the accent mark. Two short sessions.", meta: "~10 min", href: "/sounds/es/1", done: { sessions: ["sounds:es1", "sounds:es2"] } },
    { n: 2, stage: "letters", title: "Tricky consonants", note: "r and rr, j, silent h, ll, ñ, c, qu and gu; soft b, v and d; words running together. Three sessions.", meta: "~15 min", href: "/sounds/es/3", done: { sessions: ["sounds:es3", "sounds:es4", "sounds:es5"] } },
    { n: 3, stage: "letters", title: "The alphabet and accent marks", note: "Every letter and how it maps to sound, so you can read words out loud. Five sessions.", meta: "~20 min", href: "/alphabet/es/1", done: { sessions: ["alphabet:es1", "alphabet:es2", "alphabet:es3", "alphabet:es4", "alphabet:es5"] } },
    { n: 4, stage: "blocks", title: "Want, need and have", note: "Quiero, necesito, tengo.", meta: "~8 min", href: "/spanish/esf4", done: { lesson: "esf4" } },
    { n: 5, stage: "blocks", title: "Being and going", note: "Soy, estoy, voy.", meta: "~9 min", href: "/spanish/esf5", done: { lesson: "esf5" } },
    { n: 6, stage: "blocks", title: "Questions, pointers and numbers", note: "Dónde, qué, cuánto; aquí, allí; one to ten.", meta: "~9 min", href: "/spanish/esf6", done: { lesson: "esf6" } },
    { n: 7, stage: "blocks", title: "Replies and repair phrases", note: "Sí, no, gracias; más despacio, otra vez, no entiendo.", meta: "~8 min", href: "/spanish/esf7", done: { lesson: "esf7" } },
    { n: 8, stage: "talk", title: "Your first conversation", note: "Hello, a coffee near the station, and the way: everything together, guided.", meta: "~12 min", href: "/spanish/es01", done: { lesson: "es01" } },
  ],
  en: [
    { n: 1, stage: "letters", title: "Vocales y ritmo", note: "Vocales cortas y largas (ship, sheep), la schwa y la sílaba fuerte. Dos sesiones.", meta: "~10 min", href: "/sounds/en/1", done: { sessions: ["sounds:en1", "sounds:en2"] } },
    { n: 2, stage: "letters", title: "Consonantes difíciles", note: "th, h, v, la s sin e delante, y los finales de palabra. Dos sesiones.", meta: "~10 min", href: "/sounds/en/3", done: { sessions: ["sounds:en3", "sounds:en4"] } },
    { n: 3, stage: "letters", title: "El alfabeto y la ortografía", note: "Cada letra y cómo suena, para leer y deletrear tu nombre. Cuatro sesiones.", meta: "~15 min", href: "/alphabet/en/1", done: { sessions: ["alphabet:en1", "alphabet:en2", "alphabet:en3", "alphabet:en4"] } },
    { n: 4, stage: "blocks", title: "Querer, necesitar y tener", note: "I'd like, I need, I've got.", meta: "~8 min", href: "/lesson/enf4", done: { lesson: "enf4" } },
    { n: 5, stage: "blocks", title: "Ser, estar e ir", note: "I'm, I'm from, I'm going.", meta: "~9 min", href: "/lesson/enf5", done: { lesson: "enf5" } },
    { n: 6, stage: "blocks", title: "Preguntas, señalar y números", note: "Where, what, how much; here, there; del uno al diez.", meta: "~9 min", href: "/lesson/enf6", done: { lesson: "enf6" } },
    { n: 7, stage: "blocks", title: "Respuestas y frases de rescate", note: "Yes, no, thanks; slower, again, I don't understand.", meta: "~8 min", href: "/lesson/enf7", done: { lesson: "enf7" } },
    { n: 8, stage: "talk", title: "Módulo 1: tu primera conversación", note: "Pedir en un café, frase a frase.", meta: "~18 min", href: "/lesson/l01", done: { lesson: "l01" } },
  ],
};

/** Which steps are done, from the finished sessions and the lessons answered in (three answers or more). */
export function stepsDone(lang: AlphaLang, sessions: Record<string, string>, lessonAnswers: Record<string, number>): Set<number> {
  const out = new Set<number>();
  for (const s of FOUNDATION[lang]) {
    const ok = s.done.sessions ? s.done.sessions.every((k) => !!sessions[k]) : s.done.lesson ? (lessonAnswers[s.done.lesson] ?? 0) >= 3 : false;
    if (ok) out.add(s.n);
  }
  return out;
}
