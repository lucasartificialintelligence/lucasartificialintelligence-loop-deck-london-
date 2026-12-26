/**
 * The 5-minute placement (26 Dec, #2): two short items per stage, A1 to C1 — one to hear and pick the meaning, one to
 * say. It stops as soon as a stage is missed, and suggests where your path begins. An estimate, never a certificate.
 * `meaning`/options are in the learner's own language (the interface language).
 */
export type HearItem = { kind: "hear"; stage: number; audio: string; ask: string; o: string[]; a: number };
export type SayItem = { kind: "say"; stage: number; ask: string; model: string };
export type PItem = HearItem | SayItem;

/** Spanish course: learning Spanish, questions in English. */
const ES: PItem[] = [
  { kind: "hear", stage: 0, audio: "Hola, me llamo Marta. ¿Y tú?", ask: "What did she say?", o: ["Hi, I'm Marta. And you?", "Hi, I'm calling Marta.", "Hi Marta, see you later."], a: 0 },
  { kind: "say", stage: 0, ask: "Say: “I'd like a coffee, please.”", model: "Quiero un café, por favor" },
  { kind: "hear", stage: 1, audio: "Perdone, ¿la farmacia está cerca de aquí?", ask: "What is she asking?", o: ["Is the chemist's near here?", "Is the chemist's open today?", "Where can I buy medicine online?"], a: 0 },
  { kind: "say", stage: 1, ask: "Say: “I have a headache.”", model: "Me duele la cabeza" },
  { kind: "hear", stage: 2, audio: "Iba a llamarte, pero se me olvidó por completo.", ask: "What happened?", o: ["She was going to call, but she completely forgot.", "She called, but nobody answered.", "She'll call you later, she promises."], a: 0 },
  { kind: "say", stage: 2, ask: "Say: “Yesterday I went to the market with my sister.”", model: "Ayer fui al mercado con mi hermana" },
  { kind: "hear", stage: 3, audio: "No es que no quiera ir, es que de verdad no me da tiempo.", ask: "What does she mean?", o: ["She'd like to go, but she really hasn't got time.", "She doesn't want to go, and won't say why.", "She'll go if there's enough time later."], a: 0 },
  { kind: "say", stage: 3, ask: "Say: “I see your point, but I don't agree.”", model: "Entiendo lo que dices, pero no estoy de acuerdo" },
  { kind: "hear", stage: 4, audio: "Bueno, ya veremos. Ahora mismo lo tengo un poco complicado.", ask: "What is she really saying?", o: ["Probably not — it's a polite no.", "Yes, definitely, she'll be there.", "She doesn't understand the question."], a: 0 },
  { kind: "say", stage: 4, ask: "Say, politely: “If it were up to me, I'd do it differently.”", model: "Si fuera por mí, lo haría de otra manera" },
];

/** English course: learning English, questions in Spanish. */
const EN: PItem[] = [
  { kind: "hear", stage: 0, audio: "Hi, I'm Ellie. And you?", ask: "¿Qué ha dicho?", o: ["Hola, soy Ellie. ¿Y tú?", "Hola, llamo a Ellie.", "Hola Ellie, hasta luego."], a: 0 },
  { kind: "say", stage: 0, ask: "Di: «Quiero un café, por favor.»", model: "Could I have a coffee, please" },
  { kind: "hear", stage: 1, audio: "Excuse me, is there a chemist's near here?", ask: "¿Qué pregunta?", o: ["¿Hay una farmacia cerca de aquí?", "¿La farmacia abre hoy?", "¿Dónde compro medicinas por internet?"], a: 0 },
  { kind: "say", stage: 1, ask: "Di: «Me duele la cabeza.»", model: "I've got a headache" },
  { kind: "hear", stage: 2, audio: "I was going to call you, but I completely forgot.", ask: "¿Qué pasó?", o: ["Iba a llamarte, pero se le olvidó por completo.", "Llamó, pero nadie contestó.", "Te llamará luego, lo promete."], a: 0 },
  { kind: "say", stage: 2, ask: "Di: «Ayer fui al mercado con mi hermana.»", model: "Yesterday I went to the market with my sister" },
  { kind: "hear", stage: 3, audio: "It's not that I don't want to go, I just honestly haven't got time.", ask: "¿Qué quiere decir?", o: ["Le gustaría ir, pero de verdad no tiene tiempo.", "No quiere ir y no dice por qué.", "Irá si luego le sobra tiempo."], a: 0 },
  { kind: "say", stage: 3, ask: "Di: «Entiendo lo que dices, pero no estoy de acuerdo.»", model: "I see your point, but I don't agree" },
  { kind: "hear", stage: 4, audio: "Well, we'll see. It's a bit tricky for me right now.", ask: "¿Qué está diciendo de verdad?", o: ["Seguramente que no: es un no educado.", "Que sí, que seguro que va.", "Que no entiende la pregunta."], a: 0 },
  { kind: "say", stage: 4, ask: "Di, con educación: «Si fuera por mí, lo haría de otra manera.»", model: "If it were up to me, I'd do it differently" },
];

export const PLACEMENT: Record<"en" | "es", PItem[]> = { es: ES, en: EN };
export const STAGE_LEVEL = ["beginner", "beginner", "intermediate", "intermediate", "advanced"] as const;

/** Where to start: the first stage not fully right. Stops counting at the first stage with nothing right. */
export function placeFrom(right: boolean[][]): { stage: number; level: (typeof STAGE_LEVEL)[number] } {
  let stage = 0;
  for (let s = 0; s < 5; s++) {
    const r = right[s] ?? [];
    const n = r.filter(Boolean).length;
    if (r.length && n === r.length) stage = Math.min(4, s + 1);
    else {
      stage = s;
      break;
    }
  }
  return { stage, level: STAGE_LEVEL[stage]! };
}
