import type { Metadata } from "next";
import DirectionsGame from "@/components/DirectionsGame";

export const metadata: Metadata = { title: "Directions · Indicaciones · Loop Deck" };

/** Directions (18 Dec): follow them and give them, on a moving town map. ?c=es for the Spanish course. */
export default async function Directions({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const es = course === "en";
  return (
    <div lang={es ? "es" : "en"}>
      <header className="lhero" style={{ ["--c" as string]: "#f59e0b" }}>
        <a className="lhero-back" href={course === "es" ? "/spanish" : "/"}>
          ← {course === "es" ? "Spanish" : "Inicio"}
        </a>
        <div className="lhero-main">
          <span className="lhero-icon" aria-hidden="true">
            🧭
          </span>
          <div>
            <h1>{es ? "Indicaciones" : "Directions"}</h1>
            <p>
              {es
                ? "«Take the second right, then the first left». Escucha indicaciones y conduce hasta el sitio, o dáselas tú a un conductor y mira adónde le llevan tus palabras."
                : "«Toma la segunda a la derecha y luego la primera a la izquierda». Hear directions and drive there, or give them to a driver yourself and watch where your words take them."}
            </p>
          </div>
        </div>
      </header>
      <DirectionsGame course={course} />
    </div>
  );
}
