import type { Metadata } from "next";
import LevelReport from "@/components/LevelReport";

export const metadata: Metadata = { title: "Your level report · Tu informe de nivel · Loop Deck", robots: { index: false } };

/** The level report (27 Dec). /level: English course (Spanish screens); ?c=es: the Spanish course. */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string; demo?: string }> }) {
  const sp = await searchParams;
  const course = sp.c === "es" ? "es" : "en";
  const demo = sp.demo === "1";
  const en = course === "es";
  return (
    <div lang={en ? "en" : "es"}>
      <header className="lhero" style={{ ["--c" as string]: "#8b5cf6" }}>
        <a className="lhero-back" href={course === "es" ? "/hub/progress?c=es" : "/hub/progress"}>
          ← {en ? "Your progress" : "Tu progreso"}
        </a>
        <div className="lhero-main">
          <span className="lhero-icon" aria-hidden="true">
            📋
          </span>
          <div>
            <h1>{demo ? (en ? "Sample level report" : "Informe de nivel de muestra") : en ? "Your level report" : "Tu informe de nivel"}</h1>
            <p>{en ? "Stage by stage: how much you've done, how well, your estimated level, and exactly what the next level needs." : "Etapa por etapa: cuánto has hecho, qué tal, tu nivel estimado y exactamente lo que pide el siguiente nivel."}</p>
          </div>
        </div>
      </header>
      <LevelReport course={course} demo={demo} />
    </div>
  );
}
