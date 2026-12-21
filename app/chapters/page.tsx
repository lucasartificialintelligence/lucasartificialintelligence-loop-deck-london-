import type { Metadata } from "next";
import { CHAPTERS } from "@/content/chapters";
import { lesson } from "@/content/classroom";

export const metadata: Metadata = { title: "Audio stories · Loop Deck" };

/** Story chapters (21 Dec): every clash story in one place. ?c=es: the Spanish course's. */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const c = (await searchParams).c === "es" ? "es" : "en";
  const es = c === "es";
  const list = CHAPTERS.filter((x) => x.lang === c);
  return (
    <div className="chapters">
      <h1>📖 {es ? "Audio stories: listen and repeat" : "Historias en audio: escucha y repite"}</h1>
      <p className="note">
        {es
          ? "Short stories built on the pairs that trip everyone up. Listen line by line, or shadow: hear each line, then say it yourself. Each one goes with a Classroom lesson."
          : "Historias cortas sobre los pares que más confunden. Escucha frase a frase, o repite: oyes cada frase y luego la dices tú. Cada una va con una lección de la clase."}
      </p>
      <div className="cine-list">
        {list.map((x) => (
          <a key={x.id} className="cine-card card" href={`/chapters/${x.id}`}>
            <span className="cine-poster" aria-hidden>
              📖🎧
            </span>
            <b lang={x.lang}>{x.title}</b>
            <small lang={x.lang}>
              {x.sides.a.name} · {x.sides.b.name} · {x.lines.length} {es ? "lines" : "frases"}
            </small>
            <span className="note">{x.intro}</span>
            <small className="note">
              {es ? "Classroom" : "Clase"}: {lesson(x.lesson)?.title}
            </small>
            <span className="btn">{es ? "▶ Listen" : "▶ Escuchar"}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
