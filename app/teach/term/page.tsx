/** A term-by-term plan (30 Dec, #21): six half-terms of topics, app lessons, printables, scenes and the stage to aim for. */
import type { Metadata } from "next";
import { PRINTABLES, TOPICS } from "@/content/printables";
import { SCENES, GROUPS } from "@/content/real-life";
import { TERM_PLAN } from "@/content/teachers";
import PrintButton from "@/components/PrintButton";
import { SchemeDownload } from "@/components/TeacherMore3";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Term-by-term plan · Loop Deck" };

export default async function TermPlan({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  const ui = en ? "en" : "es";
  const q = course === "es" ? "?c=es" : "";
  return (
    <section className="mk term">
      <p className="no-print">
        <a href={`/teach${q}`}>{en ? "← For teachers" : "← Para profesores"}</a>
      </p>
      <h1>🗓️ {en ? "A year of speaking: the term-by-term plan" : "Un curso hablando: el plan por trimestres"}</h1>
      <p className="lead">{en ? "Six half-terms, each with its topics, the app lessons, the printable pieces, the real-life scenes and the level to aim for. Fit it around your own scheme." : "Seis medios trimestres, cada uno con sus temas, las lecciones de la app, las piezas para imprimir, las escenas de la vida real y el nivel al que apuntar. Adáptalo a tu propia programación."}</p>
      <p className="no-print row">
        <PrintButton label={en ? "🖨️ Print the plan" : "🖨️ Imprimir el plan"} />
        <SchemeDownload course={course} />
        <a className="btn ghost" href={`/scheme${q}`}>
          {en ? "Match it to your own scheme of work →" : "Ajústalo a tu programación →"}
        </a>
      </p>
      {TERM_PLAN.map((u) => (
        <section key={u.id} className="card term-unit">
          <h2>
            {u.title[ui]} <span className="mk-level">{u.stage}</span>
          </h2>
          {u.topics.map((tid) => {
            const t = TOPICS.find((x) => x.id === tid)!;
            const pieces = PRINTABLES[course].filter((p) => p.topic === tid);
            return (
              <div key={tid} className="term-topic">
                <h3>
                  {t.icon} {t.title[ui]}
                </h3>
                <p className="small">
                  {t.practise[course] && (
                    <>
                      <b>{en ? "App lesson: " : "Lección de la app: "}</b>
                      <a href={`${t.practise[course]}${course === "es" && !t.practise[course]!.startsWith("/spanish") ? "?c=es" : ""}`}>{en ? "practise it with a score →" : "practícalo con nota →"}</a> ·{" "}
                    </>
                  )}
                  <b>{en ? "Print: " : "Imprimir: "}</b>
                  {pieces.map((p, i) => (
                    <span key={p.id}>
                      {i > 0 && ", "}
                      <a href={`/make/${p.id}${q}`}>{p.title[ui]}</a>
                    </span>
                  ))}
                </p>
              </div>
            );
          })}
          {u.scenes.length > 0 && (
            <p className="small">
              <b>{en ? "Real-life scenes: " : "Escenas de la vida real: "}</b>
              {u.scenes.map((g) => (
                <span key={g}>
                  <a href={g === "day" ? `/day${q}` : `/real-life${q}#${g}`}>
                    {GROUPS[g].icon} {GROUPS[g][ui]}
                  </a>{" "}
                  ({SCENES[course].filter((s) => s.group === g).length}){" "}
                </span>
              ))}
            </p>
          )}
          {u.seasonal && (
            <p className="small">
              <b>🎉 {en ? "Seasonal: " : "De temporada: "}</b>
              <a href={`/make${q}#seasonal`}>{u.seasonal[ui]}</a>
            </p>
          )}
          <p className="small muted">{en ? `By the end: most of the ${u.stage} stage on the course map, checked in the level report.` : `Al final: casi toda la etapa ${u.stage} del mapa del curso, comprobado en el informe de nivel.`}</p>
        </section>
      ))}
      <p className="note">{en ? "A suggested order, not a requirement. No exam-board claims: use “Match your scheme” in your own words." : "Un orden sugerido, no obligatorio. Sin afirmaciones sobre exámenes oficiales: usa «Ajústalo a tu programación» con tus palabras."}</p>
    </section>
  );
}
