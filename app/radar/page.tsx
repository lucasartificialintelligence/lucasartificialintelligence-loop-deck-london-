import type { Metadata } from "next";
import ModuleBar from "@/components/ModuleBar";
import EarLab from "@/components/EarLab";

export const metadata: Metadata = { title: "Subtext radar · El radar del subtexto · Loop Deck" };

/** Subtext radar (18 Dec): one of the C1–C2 ear labs. ?c=es for the Spanish course. */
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
            📡
          </span>
          <div>
            <h1>{es ? "El radar del subtexto" : "Subtext radar"}</h1>
            <p>{es ? "Nivel avanzado. Una frase educada que quiere decir otra cosa: elige lo que de verdad significa, míralo revelado y escucha una buena respuesta." : "Advanced. A polite line that means something else: pick what they really mean, see it revealed, then hear a good reply."}</p>
          </div>
        </div>
      </header>
      <ModuleBar href="/radar" course={course} />
      <EarLab kind="radar" course={course} />
    </div>
  );
}
