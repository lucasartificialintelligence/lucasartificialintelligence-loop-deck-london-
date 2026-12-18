import type { Metadata } from "next";
import { LEVEL_NAME, READINGS, type ReadLevel } from "@/content/readings";

export const metadata: Metadata = { title: "Read along · Lee a la vez · Loop Deck" };

/** Read along (18 Dec): the stories, by level, for the course you're on (?c=es for the Spanish course). */
export default async function ReadList({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const learn = (await searchParams).c === "es" ? "es" : "en";
  const ui = learn === "es" ? "en" : "es";
  const es = ui === "es";
  const levels: ReadLevel[] = ["beginner", "intermediate", "advanced"];
  return (
    <div lang={ui}>
      <header className="lhero" style={{ ["--c" as string]: "#34d399" }}>
        <a className="lhero-back" href={learn === "es" ? "/spanish" : "/"}>
          ← {learn === "es" ? "Spanish" : "Inicio"}
        </a>
        <div className="lhero-main">
          <span className="lhero-icon" aria-hidden="true">
            📖
          </span>
          <div>
            <h1>{es ? "Lee a la vez" : "Read along"}</h1>
            <p>{es ? "Historias cortas, frase a frase: el inglés arriba y tu español debajo. Escúchalas, léelas a la vez y luego, de memoria." : "Short stories, line by line: the Spanish on top, your English underneath. Hear them, read along, then from memory."}</p>
          </div>
        </div>
      </header>
      {levels.map((lv) => (
        <section key={lv} className="read-level">
          <h2>{LEVEL_NAME[ui][lv]}</h2>
          <ul className="scenegrid">
            {READINGS.filter((r) => r.level === lv).map((r) => (
              <li key={r.id}>
                <a href={`/leer/${r.id}${learn === "es" ? "?c=es" : ""}`} style={{ ["--c" as string]: lv === "beginner" ? "#34d399" : lv === "intermediate" ? "#38bdf8" : "#a78bfa" }}>
                  <span className="scenegrid-icon" aria-hidden="true">
                    📖
                  </span>
                  <span className="scenegrid-body">
                    <small>{r.lines.length} {es ? "frases" : "lines"}</small>
                    <strong lang={learn}>{r.title[learn]}</strong>
                    <span>{r.title[ui]}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
