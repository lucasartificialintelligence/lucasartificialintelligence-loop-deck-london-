import type { Metadata } from "next";
import MonthReport from "@/components/MonthReport";
import { ProgressLetter } from "@/components/More6";
import "@/styles/feat-gift.css";

export const metadata: Metadata = { title: "Your month · Tu mes · Loop Deck", robots: { index: false } };

/** The monthly progress report (27 Dec). /report: English course (Spanish screens); ?c=es: the Spanish course. */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <div lang={en ? "en" : "es"}>
      <header className="lhero" style={{ ["--c" as string]: "#22c55e" }}>
        <a className="lhero-back" href={course === "es" ? "/hub/progress?c=es" : "/hub/progress"}>
          ← {en ? "Your progress" : "Tu progreso"}
        </a>
        <div className="lhero-main">
          <span className="lhero-icon" aria-hidden="true">
            📈
          </span>
          <div>
            <h1>{en ? "Your month" : "Tu mes"}</h1>
            <p>{en ? "What you said, what got better and what's next, built on this phone from your own scores." : "Lo que has dicho, lo que ha mejorado y lo siguiente, hecho en este móvil con tus notas."}</p>
          </div>
        </div>
      </header>
      <MonthReport course={course} />
      <ProgressLetter course={course} />
    </div>
  );
}
