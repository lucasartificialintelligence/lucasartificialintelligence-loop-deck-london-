/** Long conversations with a mood meter (31 Dec, #3). */
import type { Metadata } from "next";
import { LONG } from "@/content/more-4";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Long conversations · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk-index">
      <h1>🗣️ {en ? "Long conversations" : "Conversaciones largas"}</h1>
      <p className="lead">{en ? "Ten turns or more, several endings, and a meter showing how the other person feels about how you're handling it. No AI: every line is written and checked." : "Diez turnos o más, varios finales y un medidor de cómo se siente la otra persona con lo que dices. Sin IA: cada frase está escrita y revisada."}</p>
      <div className="mk-grid">
        {LONG[course].map((b) => (
          <a key={b.id} className="mk-card card" href={`/long/${b.id}${course === "es" ? "?c=es" : ""}`}>
            <span className="rl-icon" aria-hidden="true">
              {b.icon}
            </span>
            <strong>{b.title[en ? "en" : "es"]}</strong>
            <span className="muted small">
              {b.level} · {b.nodes.length - 1} {en ? "turns" : "turnos"}
            </span>
          </a>
        ))}
      </div>
      <p className="small">
        <a href={`/branch${course === "es" ? "?c=es" : ""}`}>{en ? "Shorter ones: choose-your-path conversations →" : "Más cortas: conversaciones con caminos →"}</a>
      </p>
    </section>
  );
}
