/** A kit for independent learner testing (30 Dec, second 30 #26). Adults only; Loop Deck collects nothing. */
import type { Metadata } from "next";
import PrintNow from "@/components/PrintNow";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Try it for two weeks: a tester's kit · Loop Deck", robots: { index: false } };

const PLAN = {
  en: [
    ["Day 1", "Take the 5-minute placement and write your stage on this sheet. Then do one lesson."],
    ["Days 2–6", "One lesson or scene a day, 10–20 minutes. Tick the box each day."],
    ["Day 7", "Do a boss level for your stage. Write down your estimate."],
    ["Days 8–13", "Keep going: one a day. Try the gym or a branching conversation once."],
    ["Day 14", "Take the placement again and the boss level again. Write both down, then fill in the questions."],
  ],
  es: [
    ["Día 1", "Haz la comprobación rápida de nivel (5 minutos) y apunta tu etapa en esta hoja. Luego haz una lección."],
    ["Días 2–6", "Una lección o escena al día, 10–20 minutos. Marca la casilla cada día."],
    ["Día 7", "Haz el nivel final de tu etapa. Apunta tu estimación."],
    ["Días 8–13", "Sigue: una al día. Prueba una vez el gimnasio o una conversación con caminos."],
    ["Día 14", "Repite la comprobación de nivel y el nivel final. Apunta los dos y contesta las preguntas."],
  ],
};
const QS = {
  en: ["What did you use most?", "What was hard or confusing?", "Did anything feel wrong, unfair or not like real speech?", "Do you feel more ready to speak than two weeks ago? Why?", "Would you keep using it? What would make you stop?"],
  es: ["¿Qué usaste más?", "¿Qué fue difícil o confuso?", "¿Algo te pareció mal, injusto o poco natural?", "¿Te sientes más preparado para hablar que hace dos semanas? ¿Por qué?", "¿Seguirías usándolo? ¿Qué haría que lo dejaras?"],
};

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const en = (await searchParams).c === "es";
  const ui = en ? "en" : "es";
  const q = en ? "?c=es" : "";
  return (
    <section className="mk trial">
      <h1>🧪 {en ? "Try it for two weeks: a tester's kit" : "Pruébalo dos semanas: kit para probadores"}</h1>
      <p className="lead">{en ? "For adult volunteers (18+) who want to test Loop Deck honestly. Print this sheet and keep it yourself." : "Para voluntarios adultos (18+) que quieran probar Loop Deck con sinceridad. Imprime esta hoja y guárdala tú."}</p>
      <p className="card">
        🔒 {en ? "Loop Deck collects nothing from this trial: no sign-up, no recordings of your voice, no results sent anywhere. What you write stays on your paper; share it only if you want to." : "Loop Deck no recoge nada de esta prueba: sin registro, sin grabaciones de tu voz, sin resultados enviados a ningún sitio. Lo que escribas se queda en tu papel; compártelo solo si quieres."}
      </p>
      <h2>{en ? "The plan" : "El plan"}</h2>
      <ol className="trial-plan">
        {PLAN[ui].map(([d, t]) => (
          <li key={d}>
            <b>{d}</b> · {t} <span className="trial-box">☐</span>
          </li>
        ))}
      </ol>
      <p className="noprint row">
        <a className="btn ghost" href={`/placement${q}`}>📍 {en ? "The quick level check" : "La comprobación de nivel"}</a>
        <a className="btn ghost" href={`/boss${q}`}>⚔️ {en ? "Boss levels" : "Niveles finales"}</a>
      </p>
      <h2>{en ? "Your numbers (estimates, not certificates)" : "Tus números (estimaciones, no certificados)"}</h2>
      <table className="trial-table">
        <tbody>
          <tr>
            <th />
            <th>{en ? "Day 1" : "Día 1"}</th>
            <th>{en ? "Day 7" : "Día 7"}</th>
            <th>{en ? "Day 14" : "Día 14"}</th>
          </tr>
          <tr>
            <th>{en ? "Placement stage" : "Etapa en la prueba"}</th>
            <td />
            <td>—</td>
            <td />
          </tr>
          <tr>
            <th>{en ? "Boss level %" : "Nivel final %"}</th>
            <td>—</td>
            <td />
            <td />
          </tr>
        </tbody>
      </table>
      <h2>{en ? "Questions" : "Preguntas"}</h2>
      <ol className="trial-qs">
        {QS[ui].map((x) => (
          <li key={x}>
            {x}
            <div className="trial-lines" />
          </li>
        ))}
      </ol>
      <p className="note">{en ? "Two weeks is too short to prove a method works, and the phone's estimates aren't exam results. This kit is for honest first impressions, not a study." : "Dos semanas son poco para demostrar que un método funciona, y las estimaciones del móvil no son resultados de examen. Este kit es para primeras impresiones sinceras, no un estudio."}</p>
      {/* 31 Dec, #28: running a round with several testers */}
      <section className="card noprint">
        <h2>{en ? "Running a round with several testers" : "Cómo organizar una ronda con varios probadores"}</h2>
        <ol>
          {(en
            ? ["Find 5–10 adult volunteers (18+), ideally a mix of levels, ages and phones.", "Give each one this sheet on day 1. Don't coach them: you want first impressions.", "On day 14, meet each tester for 15 minutes and go through their answers together. Take notes on paper.", "Sort what you heard into three piles: broken (fix now), confusing (rewrite), wished for (consider).", "Fix the broken pile first, then run a second, smaller round to check the fixes worked."]
            : ["Busca 5–10 voluntarios adultos (18+), si puede ser de niveles, edades y móviles distintos.", "Dale a cada uno esta hoja el día 1. No les guíes: quieres primeras impresiones.", "El día 14, queda 15 minutos con cada uno y repasad sus respuestas. Toma notas en papel.", "Clasifica lo que oíste en tres montones: roto (arreglar ya), confuso (reescribir), deseado (estudiar).", "Arregla primero lo roto y haz una segunda ronda más pequeña para comprobarlo."]
          ).map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
        <p className="small">{en ? "Nobody's answers go into Loop Deck. Keep the sheets only as long as you need them, and ask before quoting anyone." : "Las respuestas de nadie entran en Loop Deck. Guarda las hojas solo el tiempo necesario y pide permiso antes de citar a alguien."}</p>
      </section>
      <p className="noprint">
        <PrintNow label={en ? "Print the kit" : "Imprime el kit"} />
      </p>
    </section>
  );
}
