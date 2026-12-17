/**
 * Where a learner starts (the owner, 17 Dec): first the language they want, then their level (beginner A1–A2,
 * intermediate B1–B2, advanced C1–C2), then what they want out of it. From that, a short path: beginners start with
 * the alphabet, one small step at a time; everyone else starts where they'd learn most. The CEFR letters are the
 * learner's own description of their level, never a certificate or a test result.
 *
 * Kept on the phone only (localStorage), like everything else.
 */
import type { AlphaLang } from "./alphabet";

export type Level = "beginner" | "intermediate" | "advanced";
export type Goal = "conversation" | "fluent" | "travel" | "work" | "pronunciation";
export type Profile = { learn: AlphaLang; level: Level; goal: Goal; at: string };

export const PROFILE_KEY = "loopdeck.profile";

/** The words for each choice, in the language the learner reads (Spanish for learners of English, and the other way). */
export const LEVELS: Record<Level, { cefr: string; es: string; en: string; esLine: string; enLine: string }> = {
  beginner: { cefr: "A1–A2", es: "Principiante", en: "Beginner", esLine: "Desde cero, o sé muy poco.", enLine: "From zero, or I know very little." },
  intermediate: { cefr: "B1–B2", es: "Intermedio", en: "Intermediate", esLine: "Me defiendo, pero me cuesta hablar con fluidez.", enLine: "I get by, but speaking doesn't flow yet." },
  advanced: { cefr: "C1–C2", es: "Avanzado", en: "Advanced", esLine: "Hablo bien; quiero pulir el acento y entender a los nativos.", enLine: "I speak well; I want to polish my accent and follow native speed." },
};
export const GOALS: Record<Goal, { es: string; en: string }> = {
  conversation: { es: "Mantener una conversación", en: "Hold a conversation" },
  fluent: { es: "Hablar con fluidez", en: "Become fluent" },
  travel: { es: "Viajar o mudarme", en: "Travel or move there" },
  work: { es: "Trabajo", en: "Work" },
  pronunciation: { es: "Mejorar la pronunciación", en: "Better pronunciation" },
};

export type Step = { title: string; href: string; note: string };

/** The path for a profile: a few steps, in the reader's language, every one a real page. */
export function pathFor(p: Pick<Profile, "learn" | "level" | "goal">): Step[] {
  const steps: Step[] = [];
  if (p.learn === "en") {
    if (p.level === "beginner") {
      steps.push({ title: "El alfabeto en inglés", href: "/alphabet/en/1", note: "Cuatro sesiones cortas: una letra cada vez, despacio." });
      steps.push({ title: "Bienvenida: cómo funciona", href: "/lesson/welcome", note: "Dos minutos: escuchas, respondes en voz alta, te puntuamos." });
      steps.push({ title: "Módulo 1: pedir en un café", href: "/lesson/l01", note: "Tu primera conversación, frase a frase." });
    } else if (p.level === "intermediate") {
      steps.push({ title: "Prueba de nivel (1 minuto)", href: "/lesson/placement", note: "Para saber por qué módulo empezar." });
      steps.push({ title: "Módulo 1: pedir en un café", href: "/lesson/l01", note: "Rápido para ti, pero con el ritmo de Londres." });
      steps.push({ title: "Repaso del alfabeto (opcional)", href: "/alphabet/en/1", note: "Las letras que más confunden: A, E, I, G, J." });
    } else {
      steps.push({ title: "Jefes finales de pronunciación", href: "/practice", note: "Un hábito cada vez: th, la t de Londres, la h, la s." });
      steps.push({ title: "Entender a los nativos: el MLE y el teléfono", href: "/lesson/lab-mle", note: "El inglés rápido de Londres, para entenderlo." });
      steps.push({ title: "Prueba mensual", href: "/test/month", note: "Dónde estás en cada parte del curso." });
    }
    const extra: Record<Goal, Step> = {
      conversation: { title: "Respuestas de reflejo", href: "/lesson/lab-reply", note: "You alright? Cheers! Contestar al momento." },
      fluent: { title: "Apagón de la schwa", href: "/lesson/lab-blackout", note: "Hablar y entender sin pararte en cada palabra." },
      travel: { title: "Rescates de 3 minutos", href: "/practice", note: "El médico, el piso, el transporte: lo urgente." },
      work: { title: "La oficina y las videollamadas", href: "/lesson/pack-office", note: "Reuniones, el micro silenciado, pedir con educación." },
      pronunciation: { title: "Jefe final: la th", href: "/lesson/boss-th", note: "Frases difíciles para un solo sonido." },
    };
    steps.push(extra[p.goal]);
  } else {
    if (p.level === "beginner") {
      steps.push({ title: "The Spanish alphabet", href: "/alphabet/es/1", note: "Five short sessions: one letter at a time, slowly. Vowels first." });
      steps.push({ title: "Lesson 1: a coffee near the station", href: "/spanish/es01", note: "Your first conversation, phrase by phrase." });
    } else if (p.level === "intermediate") {
      steps.push({ title: "Lesson 1: a coffee near the station", href: "/spanish/es01", note: "A quick warm-up with clean Spanish vowels." });
      steps.push({ title: "Lesson 2: ser, estar and agreement", href: "/spanish/es02", note: "The two verbs for 'to be', said out loud." });
    } else {
      steps.push({ title: "Lesson 3: false friends", href: "/spanish/es03", note: "Embarazada, actualmente, excitado: the classic traps." });
      steps.push({ title: "Lesson 2: ser, estar and agreement", href: "/spanish/es02", note: "Check the slips that last longest." });
    }
    if (p.level !== "beginner") steps.push({ title: "Alphabet refresher (optional)", href: "/alphabet/es/1", note: "Clean vowels, the rolled r, ñ." });
  }
  return steps;
}
