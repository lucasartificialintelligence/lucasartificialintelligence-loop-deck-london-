import type { Metadata } from "next";
import ModuleBar from "@/components/ModuleBar";
import FrictionLab from "@/components/FrictionLab";

export const metadata: Metadata = { title: "Tone dial · El dial del tono · Loop Deck" };

/** Tone dial (18 Dec): one of the C1–C2 friction labs. ?c=es for the Spanish course. */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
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
            🎚️
          </span>
          <div>
            <h1>{es ? "El dial del tono" : "Tone dial"}</h1>
            <p>{es ? "Nivel avanzado. Un mensaje seco o demasiado servil: dilo otra vez un punto más cálido, o un punto más firme, para la persona de la tarjeta." : "Advanced. A blunt or grovelling message: say it again one notch warmer, or one notch firmer, to the person on the card."}</p>
          </div>
        </div>
      </header>
      <ModuleBar href="/tone" course={course} />
      <FrictionLab kind="tone" course={course} />
    </div>
  );
}
