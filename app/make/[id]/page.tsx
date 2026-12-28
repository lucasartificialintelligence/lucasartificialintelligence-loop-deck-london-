/** One cut-and-make piece: what you need, how to make it, how to use it to speak, then the sheet to print. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HOW, PRINTABLES, courseOfPrintable, printableById } from "@/content/printables";
import MakeSheet, { MakeKey } from "@/components/MakeSheet";
import MakePlay, { MakePrint } from "@/components/MakePlay";
import "@/styles/feat-make.css";

export function generateStaticParams() {
  return [...PRINTABLES.es, ...PRINTABLES.en].map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = printableById((await params).id);
  if (!p) return {};
  const ui = courseOfPrintable(p.id) === "es" ? "en" : "es";
  return { title: `${p.title[ui]} · Loop Deck` };
}

export default async function MakeOne({ params }: { params: Promise<{ id: string }> }) {
  const p = printableById((await params).id);
  if (!p) notFound();
  const course = courseOfPrintable(p.id);
  const ui = course === "es" ? "en" : "es";
  const en = ui === "en";
  const h = HOW[p.kind];
  const q = course === "es" ? "?c=es" : "";
  return (
    <section className="mk">
      <div className="no-print mk-top">
        <p>
          <a href={`/make${q}`}>{en ? "← Cut and make" : "← Recorta y monta"}</a>
        </p>
        <h1>
          {p.icon} {p.title[ui]}
        </h1>
        <div className="mk-how">
          <div className="card">
            <h2>{en ? "You need" : "Necesitas"}</h2>
            <p>{h.need[ui]}</p>
            <p className="muted small">{en ? `About ${h.mins} minutes to make.` : `Unos ${h.mins} minutos para montarlo.`}</p>
          </div>
          <div className="card">
            <h2>{en ? "Make it" : "Móntalo"}</h2>
            <ol>
              {h.make.map((x) => (
                <li key={x.en}>{x[ui]}</li>
              ))}
            </ol>
          </div>
          <div className="card">
            <h2>{en ? "Then speak" : "Y a hablar"}</h2>
            <ol>
              {h.play.map((x) => (
                <li key={x.en}>{x[ui]}</li>
              ))}
            </ol>
          </div>
        </div>
        <MakePrint ui={ui} />
        <p className="note">{en ? "In the print window: A4, scale 100%, no headers and footers. Choose “Save as PDF” to download it." : "En la ventana de impresión: A4, escala 100 %, sin encabezados ni pies. Elige «Guardar como PDF» para descargarlo."}</p>
      </div>
      <MakePlay p={p} ui={ui} lang={course} />
      <div className="mk-pages">
        <MakeSheet p={p} ui={ui} />
      </div>
      <details className="mk-keybox no-print">
        <summary>🗝️ {en ? "Teacher's key (answers and the domino chain)" : "Clave del profesor (respuestas y la cadena del dominó)"}</summary>
      </details>
      <div className="mk-keypage">
        <MakeKey p={p} ui={ui} />
      </div>
    </section>
  );
}
