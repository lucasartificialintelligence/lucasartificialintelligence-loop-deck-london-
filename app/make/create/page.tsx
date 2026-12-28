/** Make your own cut-and-make sheet from your own phrases, or a blank template (28 Dec). */
import type { Metadata } from "next";
import MakeCreate from "@/components/MakeCreate";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Make your own sheet · Loop Deck", robots: { index: false } };

export default async function CreatePage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <div className="no-print mk-top">
        <p>
          <a href={`/make${course === "es" ? "?c=es" : ""}`}>{en ? "← Cut and make" : "← Recorta y monta"}</a>
        </p>
        <h1>✏️ {en ? "Make your own sheet" : "Crea tu propia hoja"}</h1>
        <p className="lead">{en ? "Choose a format, type your phrases, and print. Same cut lines, speaking strip and print options as every other piece." : "Elige un formato, escribe tus frases e imprime. Las mismas líneas de corte, franja para hablar y opciones de impresión que las demás piezas."}</p>
      </div>
      <MakeCreate course={course} />
    </section>
  );
}
