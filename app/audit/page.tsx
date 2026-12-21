import type { Metadata } from "next";
import ModuleBar from "@/components/ModuleBar";
import EarLab from "@/components/EarLab";

export const metadata: Metadata = { title: "Claim audit · Auditoría de versiones · Loop Deck" };

/** Claim audit (18 Dec): one of the C1–C2 ear labs. ?c=es for the Spanish course. */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const es = course === "en";
  return (
    <div lang={es ? "es" : "en"}>
      <header className="lhero" style={{ ["--c" as string]: "#0ea5e9" }}>
        <a className="lhero-back" href={course === "es" ? "/advanced?c=es" : "/advanced"}>
          ← {es ? "Inglés avanzado" : "Advanced speaking"}
        </a>
        <div className="lhero-main">
          <span className="lhero-icon" aria-hidden="true">
            🧾
          </span>
          <div>
            <h1>{es ? "Auditoría de versiones" : "Claim audit"}</h1>
            <p>{es ? "Nivel avanzado. Dos mensajes que no coinciden: clasifica cada afirmación en lo que dicen los dos, lo que dice solo una parte y lo que no dice nadie." : "Advanced. Two messages that don't agree: sort each statement into what both say, what only one side says, and what nobody says."}</p>
          </div>
        </div>
      </header>
      <ModuleBar href="/audit" course={course} />
      <EarLab kind="audit" course={course} />
    </div>
  );
}
