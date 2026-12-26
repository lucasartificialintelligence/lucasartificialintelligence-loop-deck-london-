import "@/styles/feat-read.css";
import type { Metadata } from "next";
import { LEVEL_NAME, READINGS, type ReadLevel } from "@/content/readings";
import StoryCover from "@/components/StoryCover";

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
            <p>{es ? "Elige una historia y léela en voz alta. El móvil sigue tu voz frase a frase y marca cada palabra." : "Pick a story and read it out loud. The phone follows your voice line by line and marks every word."}</p>
          </div>
        </div>
      </header>
      <ol className="howread">
        <li>
          <b>1</b> {es ? "Elige una historia" : "Pick a story"}
        </li>
        <li>
          <b>2</b> {es ? "Pulsa 🎤 y léela en voz alta" : "Tap 🎤 and read it out loud"}
        </li>
        <li>
          <b>3</b> {es ? "Tus palabras se ponen en verde" : "Watch your words turn green"}
        </li>
      </ol>
      {levels.map((lv) => (
        <section key={lv} className="read-level">
          <h2>{LEVEL_NAME[ui][lv]}</h2>
          <ul className="bookshelf">
            {READINGS.filter((r) => r.level === lv).map((r) => (
              <li key={r.id}>
                <a className={`bookcard lv-${lv}`} href={`/leer/${r.id}${learn === "es" ? "?c=es" : ""}`}>
                  <span className="bookcard-cover">
                    <StoryCover cover={r.cover} id={r.id} />
                    <span className="bookcard-badge">{LEVEL_NAME[ui][lv].split(" · ")[1]}</span>
                  </span>
                  <span className="bookcard-body">
                    <strong lang={learn}>{r.title[learn]}</strong>
                    <span className="bookcard-sub">{r.title[ui]}</span>
                    <span className="bookcard-meta">
                      📖 {r.lines.length} {es ? "frases" : "lines"} · 🎤 {es ? "léela en voz alta" : "read it aloud"}
                    </span>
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
