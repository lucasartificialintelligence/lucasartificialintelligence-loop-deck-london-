/** One cut-and-make piece: what you need, how to make it, how to use it to speak, then the sheet to print. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HOW, PRINTABLES, courseOfPrintable, pagesOf, printableById, topicOf } from "@/content/printables";
import MakeSheet, { MakeKey, lessonPlan } from "@/components/MakeSheet";
import { pieceChecked } from "@/lib/reviewed";
import MakePlay, { MakePrint } from "@/components/MakePlay";
import { LevelsCard } from "@/components/TeacherMore3";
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
        <p className="mk-meta">
          <span className="mk-level">{p.level}</span>{" "}
          {pieceChecked(p) ? <span className="mk-level on">✓ {en ? "Native-checked" : "Revisado por un nativo"}</span> : <span className="mk-level">{en ? "Not yet native-checked" : "Aún sin revisar por un nativo"}</span>}{" "}
          <a href={`/make${q}#${p.topic}`}>
            {topicOf(p.topic).icon} {topicOf(p.topic).title[ui]}
          </a>{" "}
          · {pagesOf(p) === 1 ? (en ? "1 page" : "1 página") : en ? `${pagesOf(p)} pages` : `${pagesOf(p)} páginas`}
          {topicOf(p.topic).practise[course] && (
            <>
              {" "}
              ·{" "}
              <a href={`${topicOf(p.topic).practise[course]}${course === "es" && !topicOf(p.topic).practise[course]!.startsWith("/spanish") ? "?c=es" : ""}`}>
                🎧 {en ? "Practise it in the app, with a score →" : "Practícalo en la app, con nota →"}
              </a>
            </>
          )}{" "}
          ·{" "}
          <a href={`/sounds/${course}`}>🔤 {en ? `Sound to watch: ${p.sound}` : `Sonido del día: ${p.sound}`}</a>
        </p>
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
        <details className="card mk-plan">
          <summary>
            <b>📋 {en ? "Lesson plan (about 25 minutes) and cover notes" : "Plan de clase (unos 25 minutos) y notas para sustitutos"}</b>
          </summary>
          <ul>
            {lessonPlan(p, ui, h).map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </details>
        <LevelsCard p={p} ui={ui} />
        <MakePrint ui={ui} />
        <p className="note">{en ? "In the print window: A4, scale 100%, no headers and footers. Choose “Save as PDF” to download it." : "En la ventana de impresión: A4, escala 100 %, sin encabezados ni pies. Elige «Guardar como PDF» para descargarlo."}</p>
      </div>
      <MakePlay p={p} ui={ui} lang={course} />
      <div className="mk-pages">
        <MakeSheet p={p} ui={ui} />
      </div>
      <details className="mk-keybox no-print">
        <summary>🗝️ {en ? "Teacher's key and lesson plan (the cover pack)" : "Clave del profesor y plan de clase (el pack para sustitutos)"}</summary>
      </details>
      <div className="mk-keypage">
        <MakeKey p={p} ui={ui} how={h} />
      </div>
    </section>
  );
}
