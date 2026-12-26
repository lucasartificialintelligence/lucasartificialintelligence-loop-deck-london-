import type { Metadata } from "next";
import BackupBox from "@/components/BackupBox";

export const metadata: Metadata = { title: "New phone · Móvil nuevo · Loop Deck", description: "Move your progress to a new phone with one file. No account." };

/** Move to a new phone (26 Dec, late). /backup for the English course (Spanish screens), ?c=es for the Spanish course. */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const ui = course === "en" ? "es" : "en";
  return (
    <div lang={ui}>
      <header className="lhero" style={{ ["--c" as string]: "#22c55e" }}>
        <a className="lhero-back" href={course === "es" ? "/hub/progress?c=es" : "/hub/progress"}>
          ← {ui === "es" ? "Tu progreso" : "Your progress"}
        </a>
        <div className="lhero-main">
          <span className="lhero-icon" aria-hidden="true">
            📲
          </span>
          <div>
            <h1>{ui === "es" ? "Móvil nuevo" : "New phone"}</h1>
            <p>{ui === "es" ? "Loop Deck no tiene cuentas: tu progreso vive en este móvil. Para llevártelo, una copia en un archivo." : "Loop Deck has no accounts: your progress lives on this phone. To take it with you, one copy in one file."}</p>
          </div>
        </div>
      </header>
      <BackupBox ui={ui} />
    </div>
  );
}
