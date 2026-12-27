/**
 * School pilots (27 Dec, growth #4): a free term for a few schools, then an end-of-term summary of class-level numbers.
 * Like /schools, a DRAFT until the owner has had it checked, and kept out of search engines until then.
 */
import type { Metadata } from "next";
import PilotForm from "@/components/PilotForm";
import PilotSummary from "@/components/PilotSummary";
import { PILOT_PLACES } from "@/lib/pilot";
import "@/styles/feat-gift.css";

export const metadata: Metadata = { title: "A free pilot term for schools (draft) · Loop Deck", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const en = (await searchParams).c === "es";
  const ui = en ? "en" : "es";
  return (
    <article className="pilot" lang={ui}>
      <p className="draft-banner" role="note">
        {en ? "Draft: needs a legal check (including the Children's Code) before any school starts." : "Borrador: necesita una revisión legal (incluido el código de protección de menores) antes de que empiece ningún colegio."}
      </p>
      <header className="lhero" style={{ ["--c" as string]: "#14b8a6" }}>
        <a className="lhero-back" href={en ? "/schools?c=es" : "/schools"}>
          ← {en ? "Schools" : "Colegios"}
        </a>
        <div className="lhero-main">
          <span className="lhero-icon" aria-hidden="true">
            🏫
          </span>
          <div>
            <h1>{en ? "A free pilot term" : "Un trimestre piloto gratis"}</h1>
            <p>
              {en
                ? `For ${PILOT_PLACES} schools: a whole term of Loop Deck for every class, free. At the end, a one-page summary of class totals that we may quote.`
                : `Para ${PILOT_PLACES} colegios: un trimestre entero de Loop Deck para todas las clases, gratis. Al final, un resumen de una página con los totales de clase, que podremos citar.`}
            </p>
          </div>
        </div>
      </header>
      <div className="pilot-cols">
        <section className="card">
          <h2>{en ? "What the school gets" : "Qué recibe el colegio"}</h2>
          <ul>
            <li>{en ? "Everything in the school licence, for one term, at no cost and with no card." : "Todo lo de la licencia de colegio, durante un trimestre, gratis y sin tarjeta."}</li>
            <li>{en ? "Seat codes for every class: pupils join by number, never by name." : "Códigos para cada grupo: los alumnos entran por número, nunca por nombre."}</li>
            <li>{en ? "A setting-up call and help by email through the term." : "Una llamada para empezar y ayuda por correo durante el trimestre."}</li>
            <li>{en ? "At the end, the choice to carry on at the normal price, or stop. Nothing renews by itself." : "Al final, la opción de seguir al precio normal, o parar. Nada se renueva solo."}</li>
          </ul>
          <h2>{en ? "What we ask" : "Qué pedimos"}</h2>
          <ul>
            <li>{en ? "Use it in at least one lesson a week." : "Usarlo en al menos una clase por semana."}</li>
            <li>{en ? "Fill in the one-page summary below at the end of term: class totals and a few words, no names." : "Rellenar el resumen de una página de abajo al final del trimestre: totales de clase y unas palabras, sin nombres."}</li>
          </ul>
          <h2>{en ? "What we never collect" : "Lo que nunca recogemos"}</h2>
          <ul>
            <li>{en ? "Pupils' names, recordings, or results seat by seat." : "Nombres de alumnos, grabaciones ni resultados por alumno."}</li>
            <li>{en ? "Anything a pupil says: pupils' answers never go to an AI or a server." : "Nada de lo que dice un alumno: sus respuestas nunca van a una IA ni a un servidor."}</li>
          </ul>
        </section>
        <div>
          <h2>{en ? "Ask for a pilot" : "Pide un piloto"}</h2>
          <PilotForm ui={ui} />
        </div>
      </div>
      <PilotSummary ui={ui} />
    </article>
  );
}
