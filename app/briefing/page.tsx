import type { Metadata } from "next";
import ModuleBar from "@/components/ModuleBar";
import AdvLab from "@/components/AdvLab";

export const metadata: Metadata = { title: "Pass it on · Cuéntaselo · Loop Deck" };

/** Pass it on (18 Dec): hear a voice note once, relay it to someone who wasn't there. ?c=es for the Spanish course. */
export default async function BriefingPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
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
            📨
          </span>
          <div>
            <h1>{es ? "Cuéntaselo" : "Pass it on"}</h1>
            <p>
              {es
                ? "Nivel avanzado. Oyes un audio rápido una sola vez y se lo cuentas a alguien que no estaba, en el tono que necesita. No es traducir palabra por palabra: es pasar lo importante."
                : "Advanced. Hear a fast voice note once, then relay it to someone who wasn't there, in the tone they need. Not word for word: just what matters."}
            </p>
          </div>
        </div>
      </header>
      <ModuleBar href="/briefing" course={course} />
      <AdvLab kind="briefing" course={course} />
    </div>
  );
}
