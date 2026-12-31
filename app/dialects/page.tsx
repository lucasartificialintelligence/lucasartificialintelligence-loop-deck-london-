import type { Metadata } from "next";
import ModuleBar from "@/components/ModuleBar";
import EarLab from "@/components/EarLab";

export const metadata: Metadata = { title: "Dialect room · La sala de acentos · Loop Deck" };

/** Dialect room (18 Dec): one of the C1–C2 ear labs. ?c=es for the Spanish course. */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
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
            🌍
          </span>
          <div>
            <h1>{es ? "La sala de acentos" : "Dialect room"}</h1>
            <p>{es ? "Nivel avanzado. Lo mismo, dicho de tres maneras en tres sitios: relaciona cada frase con su lugar, para que un solo acento deje de ser el único que entiendes." : "Advanced. The same thing, said three ways in three places: match each line to where it's from, so one accent stops being the only one you understand."}</p>
          </div>
        </div>
      </header>
      <ModuleBar href="/dialects" course={course} />
      {!es && (
        <p className="card">
          🌎 <a href="/spanish-world">Spanish around the world</a>: packs for Mexico, Colombia, the Dominican Republic, Peru, Costa Rica and Argentina.
        </p>
      )}
      <EarLab kind="dialect" course={course} />
    </div>
  );
}
