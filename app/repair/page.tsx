import type { Metadata } from "next";
import ModuleBar from "@/components/ModuleBar";
import RepairClinic from "@/components/RepairClinic";

export const metadata: Metadata = { title: "Repair clinic · Taller de arreglos · Loop Deck" };

/** The repair clinic (18 Dec): fix a slip without grovelling or switching languages. ?c=es for the Spanish course. */
export default async function RepairPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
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
            🩹
          </span>
          <div>
            <h1>{es ? "Taller de arreglos" : "Repair clinic"}</h1>
            <p>
              {es
                ? "Nivel avanzado. Acabas de meter la pata: una broma que sentó mal, una suposición equivocada, un silencio. Arréglalo en inglés, sin pasarte con las disculpas y sin cambiar al español."
                : "Advanced. You've just put your foot in it: a joke that landed badly, a wrong assumption, a long silence. Fix it in Spanish, without grovelling and without switching to English."}
            </p>
          </div>
        </div>
      </header>
      <ModuleBar href="/repair" course={course} />
      <RepairClinic course={course} />
    </div>
  );
}
