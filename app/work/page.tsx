/** Every workplace pack (1 Jan): /work for the English course, /work?c=es for Spanish. */
import type { Metadata } from "next";
import { WORK } from "@/content/more-3";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Workplace packs · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk-index" lang={en ? "en" : "es"}>
      <h1>💼 {en ? "Spanish for work" : "Inglés para el trabajo"}</h1>
      <p className="lead">{en ? `${WORK.es.length} jobs, each with the lines you'll say on day one.` : `${WORK.en.length} trabajos, cada uno con las frases que dirás el primer día.`}</p>
      <div className="mk-grid">
        {WORK[course].map((w) => (
          <a key={w.id} className="mk-card card" href={`/work/${w.id}${en ? "?c=es" : ""}`}>
            <span className="rl-icon" aria-hidden="true">{w.icon}</span>
            <strong>{w.title}</strong>
          </a>
        ))}
      </div>
    </section>
  );
}
