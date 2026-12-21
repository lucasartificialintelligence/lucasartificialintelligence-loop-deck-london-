import type { Metadata } from "next";
import ModuleBar from "@/components/ModuleBar";
import FrictionLab from "@/components/FrictionLab";

export const metadata: Metadata = { title: "Hold your turn · No sueltes la palabra · Loop Deck" };

/** Hold your turn (18 Dec): one of the C1–C2 friction labs. ?c=es for the Spanish course. */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const es = course === "en";
  return (
    <div lang={es ? "es" : "en"}>
      <header className="lhero" style={{ ["--c" as string]: "#ef4444" }}>
        <a className="lhero-back" href={course === "es" ? "/advanced?c=es" : "/advanced"}>
          ← {es ? "Inglés avanzado" : "Advanced speaking"}
        </a>
        <div className="lhero-main">
          <span className="lhero-icon" aria-hidden="true">
            ✋
          </span>
          <div>
            <h1>{es ? "No sueltes la palabra" : "Hold your turn"}</h1>
            <p>{es ? "Nivel avanzado. Habla de un tema; a los pocos segundos alguien te interrumpe. No sueltes la palabra: usa una frase nativa y termina tu idea." : "Advanced. Talk about a topic; a few seconds in, someone cuts in. Keep the floor with a native phrase and finish your point."}</p>
          </div>
        </div>
      </header>
      <ModuleBar href="/interrupt" course={course} />
      <FrictionLab kind="interrupt" course={course} />
    </div>
  );
}
