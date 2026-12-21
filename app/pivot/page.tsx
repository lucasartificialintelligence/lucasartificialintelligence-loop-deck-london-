import type { Metadata } from "next";
import ModuleBar from "@/components/ModuleBar";
import AdvLab from "@/components/AdvLab";

export const metadata: Metadata = { title: "Concede and turn · Concede y gira · Loop Deck" };

/** Concede and turn (18 Dec): grant the sharpest part of an objection, then turn to your point. ?c=es for the Spanish course. */
export default async function PivotPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const es = course === "en";
  return (
    <div lang={es ? "es" : "en"}>
      <header className="lhero" style={{ ["--c" as string]: "#a855f7" }}>
        <a className="lhero-back" href={course === "es" ? "/advanced?c=es" : "/advanced"}>
          ← {es ? "Inglés avanzado" : "Advanced speaking"}
        </a>
        <div className="lhero-main">
          <span className="lhero-icon" aria-hidden="true">
            ↪️
          </span>
          <div>
            <h1>{es ? "Concede y gira" : "Concede and turn"}</h1>
            <p>
              {es
                ? "Nivel avanzado. Alguien te lanza un argumento fuerte. En dos tiempos: dale la razón en lo mejor de lo que dice y luego gira hacia tu postura, sin apoyarte en «but»."
                : "Advanced. Someone hits you with a strong objection. Two beats: grant the best part of it, then turn to your side, without leaning on «pero»."}
            </p>
          </div>
        </div>
      </header>
      <ModuleBar href="/pivot" course={course} />
      <AdvLab kind="pivot" course={course} />
    </div>
  );
}
