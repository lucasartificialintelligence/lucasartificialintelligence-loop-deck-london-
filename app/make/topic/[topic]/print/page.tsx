/** A whole topic in one print (31 Dec, #20): every piece's pages in order. Print, or save as one PDF. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRINTABLES, TOPICS, pagesOf } from "@/content/printables";
import MakeSheet from "@/components/MakeSheet";
import PrintNow from "@/components/PrintNow";
import "@/styles/feat-make.css";

export function generateStaticParams() {
  return TOPICS.map((t) => ({ topic: t.id }));
}
export const metadata: Metadata = { title: "Print a whole topic · Loop Deck", robots: { index: false } };

export default async function Page({ params, searchParams }: { params: Promise<{ topic: string }>; searchParams: Promise<{ c?: string }> }) {
  const { topic } = await params;
  const t = TOPICS.find((x) => x.id === topic);
  if (!t) notFound();
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  const ui = en ? "en" : "es";
  const ps = PRINTABLES[course].filter((p) => p.topic === topic);
  const pages = ps.reduce((a, p) => a + pagesOf(p), 0);
  return (
    <section className="mk mk-topic-print">
      <div className="noprint">
        <p>
          <a href={`/make/topic/${topic}${en ? "?c=es" : ""}`}>← {t.title[ui]}</a>
        </p>
        <h1>
          {t.icon} {t.title[ui]}: {en ? "every piece in one print" : "todas las piezas en una impresión"}
        </h1>
        <p className="lead">
          {ps.length} {en ? "pieces" : "piezas"} · {pages} {en ? "A4 pages" : "páginas A4"}. {en ? "Choose «Save as PDF» in the print window to get one file." : "Elige «Guardar como PDF» en la ventana de impresión para tener un solo archivo."}
        </p>
        <PrintNow label={en ? "Print or save as one PDF" : "Imprimir o guardar como un PDF"} />
      </div>
      {ps.map((p) => (
        <div key={p.id} className="mk-pages topic-piece">
          <MakeSheet p={p} ui={ui} />
        </div>
      ))}
    </section>
  );
}
