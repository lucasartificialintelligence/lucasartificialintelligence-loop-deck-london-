/** The speaking and listening gym (30 Dec). */
import type { Metadata } from "next";
import { GYM } from "@/content/gym";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Speaking and listening gym · Loop Deck" };

export default async function Gym({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  const ui = en ? "en" : "es";
  const q = course === "es" ? "?c=es" : "";
  return (
    <section className="mk-index">
      <h1>🏋️ {en ? "Speaking and listening gym" : "Gimnasio de hablar y escuchar"}</h1>
      <p className="lead">{en ? "Short workouts for the things that make real conversations hard: speed, numbers, noise and sounding natural." : "Ejercicios cortos para lo que hace difíciles las conversaciones reales: la velocidad, los números, el ruido y sonar natural."}</p>
      <p>
        <a className="btn ghost" href={`/real-life${q}`}>
          🌍 {en ? "Real-life scenes →" : "Escenas de la vida real →"}
        </a>
      </p>
      {(["speak", "listen"] as const).map((k) => (
        <section key={k} className="mk-topic">
          <h2>{k === "speak" ? (en ? "🗣️ Speaking" : "🗣️ Hablar") : en ? "👂 Listening" : "👂 Escuchar"}</h2>
          <div className="mk-grid">
            {GYM.filter((g) => g.kind === k).map((g) => (
              <a key={g.id} className="mk-card card" href={`${g.href ?? `/gym/${g.id}`}${q}`}>
                <span className="rl-icon" aria-hidden="true">
                  {g.icon}
                </span>
                <strong>{g.title[ui]}</strong>
                <span className="muted small">{g.line[ui]}</span>
              </a>
            ))}
          </div>
        </section>
      ))}
    </section>
  );
}
