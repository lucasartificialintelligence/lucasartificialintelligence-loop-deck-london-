import type { Metadata } from "next";
import ModuleBar from "@/components/ModuleBar";
import DevilLadder from "@/components/DevilLadder";

export const metadata: Metadata = { title: "Devil's advocate ladder · Escalera del abogado del diablo · Loop Deck" };

/** The devil's advocate ladder (18 Dec): one stance, three pushes, tighter rules each time. ?c=es for the Spanish course. */
export default async function LadderPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const es = course === "en";
  return (
    <div lang={es ? "es" : "en"}>
      <header className="lhero" style={{ ["--c" as string]: "#f59e0b" }}>
        <a className="lhero-back" href={course === "es" ? "/advanced?c=es" : "/advanced"}>
          ← {es ? "Inglés avanzado" : "Advanced speaking"}
        </a>
        <div className="lhero-main">
          <span className="lhero-icon" aria-hidden="true">
            🪜
          </span>
          <div>
            <h1>{es ? "La escalera del abogado del diablo" : "Devil's advocate ladder"}</h1>
            <p>
              {es
                ? "Nivel avanzado. Defiende una postura mientras te aprietan tres veces: primero libre, luego sin muletillas, y al final con alguien de más rango, en formal y con menos tiempo."
                : "Advanced. Defend one stance while they push three times: first your way, then without crutch words, then to someone who outranks you, formally and with less time."}
            </p>
          </div>
        </div>
      </header>
      <ModuleBar href="/ladder" course={course} />
      <DevilLadder course={course} />
    </div>
  );
}
