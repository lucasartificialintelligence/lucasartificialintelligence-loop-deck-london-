/** Conversation-club kit (30 Dec, the third 30 #25): a one-hour plan for adult cafés and evening classes. */
import type { Metadata } from "next";
import { CLUB } from "@/content/more-3";
import { SayLine } from "@/components/More2";
import PrintNow from "@/components/PrintNow";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Conversation club kit · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  const q = en ? "?c=es" : "";
  const plan = CLUB[course];
  const mins = plan.reduce((a, s) => a + s.mins, 0);
  return (
    <section className="mk">
      <h1>☕ {en ? "Conversation club kit" : "Kit para un club de conversación"}</h1>
      <p className="lead">{en ? `A ready ${mins}-minute session for an adult conversation club, a café meet-up or an evening class. One phone per table is enough.` : `Una sesión de ${mins} minutos lista para un club de conversación de adultos, un encuentro en un café o una clase de tarde. Basta un móvil por mesa.`}</p>
      <ol className="club">
        {plan.map((s) => (
          <li key={s.title} className="card">
            <h2>
              {s.title} <span className="muted small">· {s.mins} min</span>
            </h2>
            <p>{s.how}</p>
            {s.say && (
              <ul lang={course}>
                {s.say.map((x) => (
                  <li key={x}>
                    <SayLine text={x} course={course} />
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
      <p className="row noprint">
        <a className="btn ghost" href={`/make/${course}-cube-food${q}`}>🎲 {en ? "Print a question cube" : "Imprime un cubo de preguntas"}</a>
        <a className="btn ghost" href={`/taboo${q}`}>🚫 {en ? "Open the taboo game" : "Abre el juego del tabú"}</a>
        <a className="btn ghost" href={`/real-life${q}`}>🌍 {en ? "Real-life scenes" : "Escenas reales"}</a>
        <PrintNow label={en ? "Print this plan" : "Imprime este plan"} />
      </p>
      <p className="note">{en ? "For adults. Name badges with first names only; nobody's details are collected." : "Para adultos. Etiquetas solo con el nombre de pila; no se recogen datos de nadie."}</p>
    </section>
  );
}
