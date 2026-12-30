/** Boss levels (30 Dec, second 30 #2): one per stage of the course. */
import type { Metadata } from "next";
import { COURSE_MAP } from "@/content/course-map";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Boss levels · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  const q = course === "es" ? "?c=es" : "";
  return (
    <section className="mk-index">
      <h1>⚔️ {en ? "Boss levels" : "Niveles finales"}</h1>
      <p className="lead">{en ? "One per stage: ten mixed lines from the whole stage, against the clock. Beat it to show you can use the stage, not just remember it." : "Uno por etapa: diez frases mezcladas de toda la etapa, contra reloj. Supéralo para demostrar que sabes usar la etapa, no solo recordarla."}</p>
      <div className="mk-grid">
        {COURSE_MAP[course].map((s) => (
          <a key={s.id} className="mk-card card" href={`/boss/${s.id}${q}`}>
            <span className="rl-icon" aria-hidden="true">
              ⚔️
            </span>
            <strong>
              {s.cefr} · {s.title[en ? "en" : "es"]}
            </strong>
          </a>
        ))}
      </div>
      <p className="note">{en ? "The score is the phone's estimate, not a certificate." : "La nota es la estimación del móvil, no un certificado."}</p>
    </section>
  );
}
