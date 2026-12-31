/** A whole unit in one print (31 Dec, the sixth set #17): the lines, a worksheet, exit tickets and a short test. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COURSE_MAP } from "@/content/course-map";
import { lessonLines } from "@/lib/course-lines";
import PrintNow from "@/components/PrintNow";
import "@/styles/feat-make.css";

export function generateStaticParams() {
  return COURSE_MAP.es.map((s) => ({ stage: s.id }));
}
export const metadata: Metadata = { title: "Unit pack to print · Loop Deck", robots: { index: false } };

const gap = (l: string) => {
  const w = l.split(" ");
  let k = 0;
  w.forEach((x, i) => x.replace(/[^\p{L}]/gu, "").length > w[k]!.replace(/[^\p{L}]/gu, "").length && (k = i));
  return w.map((x, i) => (i === k ? "_______" : x)).join(" ");
};

export default async function Page({ params, searchParams }: { params: Promise<{ stage: string }>; searchParams: Promise<{ c?: string }> }) {
  const { stage } = await params;
  const course = (await searchParams).c === "en" ? "en" : "es";
  const st = COURSE_MAP[course].find((s) => s.id === stage);
  if (!st) notFound();
  const ui = course === "es" ? "en" : "es";
  const ids = [...new Set(st.cando.flatMap((d) => d.links.map((l) => /^\/(lesson|spanish)\/([\w-]+)/.exec(l.href)?.[2]).filter((x): x is string => !!x)))];
  const lines = [...new Set(ids.flatMap((id) => lessonLines(course, id)))].slice(0, 24);
  const T = ui === "en" ? { lines: "Key lines", sheet: "Worksheet: fill the gap", exit: "Exit tickets", test: "Short test", say: "Say it to your partner, then write it:", name: "Seat number:" } : { lines: "Frases clave", sheet: "Ficha: completa el hueco", exit: "Tickets de salida", test: "Prueba corta", say: "Dísela a tu compañero y luego escríbela:", name: "Número de asiento:" };
  return (
    <section className="mk" lang={ui}>
      <div className="noprint">
        <h1>🖨️ {st.cefr} · {st.title[ui]}</h1>
        <p className="lead">{lines.length} lines · 4 parts. «Save as PDF» in the print window gives one file.</p>
        <PrintNow label={ui === "en" ? "Print or save as one PDF" : "Imprimir o guardar como PDF"} />
      </div>
      <div className="unit-page">
        <h2>1 · {T.lines}</h2>
        <ol lang={course}>{lines.map((l) => <li key={l}>{l}</li>)}</ol>
        <h3>{ui === "en" ? "Can-do goals" : "Objetivos"}</h3>
        <ul>{st.cando.map((d) => <li key={d.id}>{d.goal[ui]}</li>)}</ul>
      </div>
      <div className="unit-page">
        <h2>2 · {T.sheet}</h2>
        <p>{T.name} ____</p>
        <ol lang={course}>{lines.slice(0, 12).map((l) => <li key={l}>{gap(l)}</li>)}</ol>
      </div>
      <div className="unit-page">
        <h2>3 · {T.exit}</h2>
        <div className="mk-grid">
          {lines.slice(12, 18).map((l) => (
            <div key={l} className="card"><p>{T.name} ____</p><p lang={course}>{gap(l)}</p></div>
          ))}
        </div>
      </div>
      <div className="unit-page">
        <h2>4 · {T.test}</h2>
        <p>{T.name} ____</p>
        <ol lang={course}>{lines.slice(0, 6).map((l) => <li key={l}>{T.say} <span className="muted">({l.split(" ").length} {ui === "en" ? "words" : "palabras"})</span> ______________________________</li>)}</ol>
        <details className="noprint"><summary>{ui === "en" ? "Teacher's key" : "Clave del profesor"}</summary><ol lang={course}>{lines.slice(0, 6).map((l) => <li key={l}>{l}</li>)}</ol></details>
      </div>
    </section>
  );
}
