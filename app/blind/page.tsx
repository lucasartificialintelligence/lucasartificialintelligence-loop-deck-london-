import type { Metadata } from "next";
import ModuleBar from "@/components/ModuleBar";
import FrictionLab from "@/components/FrictionLab";

export const metadata: Metadata = { title: "Say it without the word · Dilo sin la palabra · Loop Deck" };

/** Say it without the word (18 Dec): one of the C1–C2 friction labs. ?c=es for the Spanish course. */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const es = course === "en";
  return (
    <div lang={es ? "es" : "en"}>
      <header className="lhero" style={{ ["--c" as string]: "#14b8a6" }}>
        <a className="lhero-back" href={course === "es" ? "/advanced?c=es" : "/advanced"}>
          ← {es ? "Inglés avanzado" : "Advanced speaking"}
        </a>
        <div className="lhero-main">
          <span className="lhero-icon" aria-hidden="true">
            🙊
          </span>
          <div>
            <h1>{es ? "Dilo sin la palabra" : "Say it without the word"}</h1>
            <p>{es ? "Nivel avanzado. Una frase densa con sus tres palabras clave prohibidas: transmite la idea igualmente. El remedio para quedarte en blanco cuando falta una palabra." : "Advanced. A dense line with its three key words banned: get the idea across anyway, the cure for freezing on a missing word."}</p>
          </div>
        </div>
      </header>
      <ModuleBar href="/blind" course={course} />
      <FrictionLab kind="blind" course={course} />
    </div>
  );
}
