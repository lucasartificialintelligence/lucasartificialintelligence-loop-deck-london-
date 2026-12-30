/** Real life (30 Dec): survival scenes with a twist, a day in the city, work packs and moving abroad. */
import type { Metadata } from "next";
import { GROUPS, SCENES } from "@/content/real-life";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Real life · Loop Deck", description: "Short spoken scenes for real problems, a day in Madrid or London, work and moving abroad." };

export default async function RealLife({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  const ui = en ? "en" : "es";
  const q = course === "es" ? "?c=es" : "";
  return (
    <section className="mk-index">
      <h1>🌍 {en ? "Real life" : "La vida real"}</h1>
      <p className="lead">{en ? "Short spoken scenes for the moments that go wrong, a whole day in Madrid, work and moving. They speak; you answer out loud. Sometimes they won't catch it, and you'll say it again." : "Escenas habladas cortas para cuando algo sale mal, un día entero en Londres, el trabajo y la mudanza. Te hablan y contestas en voz alta. A veces no te oirán y lo dirás otra vez."}</p>
      <p>
        <a className="btn" href={`/day${q}`}>
          🌞 {en ? "A day in Madrid: 8 scenes, start to finish" : "Un día en Londres: 8 escenas, de principio a fin"}
        </a>
      </p>
      {(Object.keys(GROUPS) as (keyof typeof GROUPS)[]).map((g) => (
        <section key={g} className="mk-topic" id={g}>
          <h2>
            {GROUPS[g].icon} {g === "day" ? (en ? "A day in Madrid, scene by scene" : "Un día en Londres, escena a escena") : GROUPS[g][ui]}
          </h2>
          <div className="mk-grid">
            {SCENES[course]
              .filter((s) => s.group === g)
              .map((s) => (
                <a key={s.id} className="mk-card card" href={`/real-life/${s.id}${q}`}>
                  <span className="rl-icon" aria-hidden="true">
                    {s.icon}
                  </span>
                  <strong>{s.title[ui]}</strong>
                  <span className="muted small">{en ? `${s.steps.length} lines to say` : `${s.steps.length} frases que decir`}</span>
                </a>
              ))}
          </div>
        </section>
      ))}
    </section>
  );
}
