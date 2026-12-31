/** Cover-lesson library (30 Dec, #25): a ready 30-minute lesson for every topic, built from its pieces. */
import type { Metadata } from "next";
import { HOW, PRINTABLES, TOPICS } from "@/content/printables";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Cover lessons · Loop Deck" };

export default async function Cover({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  const ui = en ? "en" : "es";
  const q = course === "es" ? "?c=es" : "";
  return (
    <section className="mk-index">
      <p>
        <a href={`/teach${q}`}>{en ? "← For teachers" : "← Para profesores"}</a>
      </p>
      <h1>🧑‍🏫 {en ? "Cover lessons: ready to run" : "Clases para sustitutos: listas para usar"}</h1>
      <p className="noprint">
        <a className="btn" href={`/teach/cover/run${q}`}>
          ▶ {en ? "Run a cover lesson from one screen" : "Da una clase de sustitución desde una pantalla"}
        </a>
      </p>
      <p className="lead">{en ? "A 30-minute lesson for every topic. No Spanish needed: the voice says every phrase. Print the topic, hand it over, done." : "Una clase de 30 minutos para cada tema. No hace falta saber inglés: la voz dice cada frase. Imprime el tema, entrégalo y listo."}</p>
      <div className="mk-grid">
        {TOPICS.filter((t) => t.id !== "classroom").map((t) => {
          const ps = PRINTABLES[course].filter((p) => p.topic === t.id);
          if (!ps.length) return null;
          const [a, b] = ps;
          return (
            <section key={t.id} className="card cover-card">
              <h2>
                {t.icon} {t.title[ui]}
              </h2>
              <ol className="small">
                <li>{en ? "5 min · Warm-up: scan the QR on the sheet; the class repeats the voice." : "5 min · Calentamiento: escanea el QR de la hoja; la clase repite lo que dice la voz."}</li>
                <li>
                  {en ? `15 min · ${a!.title.en} (` : `15 min · ${a!.title.es} (`}
                  {en ? `about ${HOW[a!.kind].mins} min to make, then speak)` : `unos ${HOW[a!.kind].mins} min para montar y luego hablar)`}
                </li>
                {b && <li>{en ? `8 min · ${b.title.en}, or play it on the whiteboard` : `8 min · ${b.title.es}, o juega en la pizarra digital`}</li>}
                <li>{en ? "2 min · Exit: each pupil says one phrase without looking." : "2 min · Salida: cada alumno dice una frase sin mirar."}</li>
              </ol>
              <p className="row">
                <a className="btn small" href={`/make/topic/${t.id}${q}`}>
                  🖨️ {en ? "Print the topic and keys" : "Imprimir el tema y las claves"}
                </a>
                <a className="btn ghost small" href={`/whiteboard${q}`}>
                  🏆 {en ? "Whiteboard" : "Pizarra"}
                </a>
              </p>
            </section>
          );
        })}
      </div>
    </section>
  );
}
