/**
 * Lesson plans (26 Dec, #37): objective, timings, starter, main task and plenary for each Classroom lesson, built from
 * the lesson itself. No exam board names: exam wording is the teacher's own, typed in and kept on their device.
 */
import { moreChecks, type Lesson } from "@/content/classroom";
import { YOUR_OWN } from "@/content/your-own";
import { chapterFor } from "@/content/chapters";

export type PlanStep = { min: number; title: string; what: string };
export type Plan = { objective: string; steps: PlanStep[]; total: number };

export function planFor(l: Lesson): Plan {
  const ui = l.lang === "es" ? "en" : "es";
  const cols = l.board.map((c) => c.label.split(":")[0]!.trim());
  const own = YOUR_OWN[l.id];
  const ch = chapterFor(l.id);
  const n = l.checks.length + moreChecks(l).length;
  const en = ui === "en";
  const steps: PlanStep[] = [
    { min: 5, title: en ? "Starter" : "Calentamiento", what: en ? `Show two lines from the board with the key word hidden: «${l.board[0]!.rows[0]!.t}» and «${l.board[1]?.rows[0]?.t ?? l.board[0]!.rows[1]!.t}». Pairs guess what's missing and why.` : `Enseña dos frases de la pizarra sin la palabra clave: «${l.board[0]!.rows[0]!.t}» y «${l.board[1]?.rows[0]?.t ?? l.board[0]!.rows[1]!.t}». Por parejas, adivinan qué falta y por qué.` },
    { min: 10, title: en ? "Explain (board mode)" : "Explicación (modo pizarra)", what: en ? `Run the explanation in board mode, one step at a time. Ask the one question at each step. Sides: ${cols.join(" / ")}.` : `Pon la explicación en modo pizarra, paso a paso. Haz la misma pregunta en cada paso. Lados: ${cols.join(" / ")}.` },
    { min: 10, title: en ? "Say it" : "Dilo", what: en ? "Choral, then pairs: every line on the board out loud, then the extra examples. Cold call by seat number." : "Todos a la vez y luego por parejas: cada frase de la pizarra en voz alta y después los ejemplos extra. Pregunta por número de puesto." },
    { min: 10, title: en ? "Check" : "Comprueba", what: en ? `Up to ${Math.min(10, n)} questions in board mode; answers on mini whiteboards. Reveal after everyone shows.` : `Hasta ${Math.min(10, n)} preguntas en modo pizarra; respuestas en minipizarras. Muestra la solución cuando todos la enseñen.` },
    { min: 5, title: en ? "Plenary: say one of your own" : "Cierre: di una tuya", what: own ? (en ? `${own.ask} Example: «${own.example}».` : `${own.ask} Ejemplo: «${own.example}».`) : en ? "Each pupil says one line of their own with the pattern." : "Cada alumno dice una frase suya con el patrón." },
  ];
  if (ch) steps.push({ min: 0, title: en ? "Homework (optional)" : "Deberes (opcional)", what: en ? `Listen to the audio story «${ch.title}» and repeat it line by line.` : `Escuchar la historia «${ch.title}» y repetirla frase a frase.` });
  return { objective: en ? `Pupils can choose correctly between ${cols.join(" and ")}, and say a line of their own with it.` : `Los alumnos saben elegir entre ${cols.join(" y ")} y decir una frase suya con ello.`, steps, total: steps.reduce((a, s) => a + s.min, 0) };
}
