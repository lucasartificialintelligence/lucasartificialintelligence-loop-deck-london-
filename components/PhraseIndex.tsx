/** The phrasebook (27 Dec): every phrase page of a course, by lesson. */
import { phrasesFor } from "@/lib/phrase-pages";
import "@/styles/feat-gift.css";

export default function PhraseIndex({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const en = ui === "en";
  const base = course === "es" ? "/how-to-say" : "/como-se-dice";
  const xs = phrasesFor(course);
  const byLesson = new Map<string, { title: string; items: typeof xs }>();
  for (const p of xs) {
    const g = byLesson.get(p.lesson.id) ?? { title: p.lesson.title, items: [] };
    g.items.push(p);
    byLesson.set(p.lesson.id, g);
  }
  return (
    <article className="phrase" lang={ui}>
      <header className="lhero" style={{ ["--c" as string]: "#0ea5e9" }}>
        <a className="lhero-back" href={course === "es" ? "/hub/learn?c=es" : "/hub/learn"}>
          ← {en ? "Learn" : "Aprender"}
        </a>
        <div className="lhero-main">
          <span className="lhero-icon" aria-hidden="true">
            📖
          </span>
          <div>
            <h1>{en ? "Spanish phrasebook" : "Frases en inglés"}</h1>
            <p>{en ? `${xs.length} everyday phrases in Spain Spanish, each with a button to hear it and a lesson to say it out loud.` : `${xs.length} frases del día a día en inglés de Londres, cada una con un botón para oírla y una lección para decirla en voz alta.`}</p>
          </div>
        </div>
      </header>
      <div className="phrase-groups">
        {[...byLesson.values()].map((g) => (
          <section key={g.title} className="card">
            <h2>{g.title}</h2>
            <ul>
              {g.items.map((p) => (
                <li key={p.slug}>
                  <a href={`${base}/${p.slug}`}>{p.from}</a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
}
