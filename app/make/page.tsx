/**
 * Cut and make (28 Dec): printable, speaking-first classroom pieces, free. Cubes, spinners, pull-tabs, dominoes, role
 * cards and sorting mats, each in both courses. Print at 100% on A4; "Save as PDF" in the print window downloads it.
 */
import type { Metadata } from "next";
import { HOW, PRINTABLES } from "@/content/printables";
import MakeSheet from "@/components/MakeSheet";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Cut and make · Loop Deck", description: "Free printable speaking activities for the classroom: question cubes, spinners, pull-tabs, dominoes, role cards and sorting mats." };

export default async function MakeIndex({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const ui = course === "es" ? "en" : "es";
  const en = ui === "en";
  const q = course === "es" ? "?c=es" : "";
  return (
    <section className="mk-index">
      <h1>✂️ {en ? "Cut and make" : "Recorta y monta"}</h1>
      <p className="lead">
        {en
          ? "Printable classroom pieces you cut, fold and build, and then use to speak: every piece is something you say out loud to a partner. Free to print and copy for your class."
          : "Piezas para la clase que recortas, doblas y montas, y luego usas para hablar: cada pieza es algo que dices en voz alta a un compañero. Gratis para imprimir y copiar en tu clase."}
      </p>
      <p className="note">{en ? "Print at 100% on A4 (or “Fit to page” on US Letter). Black and white is fine; thin card is best for cubes and tent cards." : "Imprime al 100 % en A4 (o «Ajustar a la página» en carta). En blanco y negro vale; la cartulina fina va mejor para cubos y tarjetas de rol."}</p>
      <div className="mk-grid">
        {PRINTABLES[course].map((p) => (
          <a key={p.id} className="mk-card card" href={`/make/${p.id}${q}`}>
            <span className="mk-thumb" aria-hidden="true">
              <MakeSheet p={p} ui={ui} />
            </span>
            <strong>
              {p.icon} {p.title[ui]}
            </strong>
            <span className="muted small">
              {en ? `About ${HOW[p.kind].mins} min to make · ` : `Unos ${HOW[p.kind].mins} min para montar · `}
              {p.kind === "sort" ? (en ? "2 pages" : "2 páginas") : en ? "1 page" : "1 página"}
            </span>
          </a>
        ))}
      </div>
      <p className="note">
        <a href={`/teach${q}`}>{en ? "← More for teachers" : "← Más para profesores"}</a>
      </p>
    </section>
  );
}
