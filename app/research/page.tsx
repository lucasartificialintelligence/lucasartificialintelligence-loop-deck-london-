/** What the research says, and what it doesn't (30 Dec, second 30 #27). */
import type { Metadata } from "next";
import { CLAIMS } from "@/content/research";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "What the research says · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const en = (await searchParams).c === "es";
  const ui = en ? "en" : "es";
  return (
    <section className="mk">
      <h1>📚 {en ? "What the research says, and what it doesn't" : "Lo que dice la investigación, y lo que no"}</h1>
      <p className="lead">{en ? "Loop Deck is built on a few well-studied ideas about memory and speaking. Here's each one, the study behind it, and its limits." : "Loop Deck se basa en unas pocas ideas muy estudiadas sobre la memoria y el habla. Aquí tienes cada una, el estudio que la respalda y sus límites."}</p>
      <p className="card">
        ⚠️ {en ? "Loop Deck itself hasn't been tested in an independent trial yet. These studies support how it's designed; they don't promise you a result." : "Loop Deck aún no se ha probado en un estudio independiente. Estos estudios respaldan su diseño; no te prometen un resultado."}
      </p>
      {CLAIMS.map((c) => (
        <section key={c.id} id={c.id} className="card research">
          <h2>{c.idea[ui]}</h2>
          <p>
            <b>{en ? "The study" : "El estudio"}:</b> <a href={c.url}>{c.study}</a>
          </p>
          <p>
            <b>{en ? "What it found" : "Qué encontró"}:</b> {c.found[ui]}
          </p>
          <p>
            <b>{en ? "How Loop Deck uses it" : "Cómo lo usa Loop Deck"}:</b> {c.use[ui]}
          </p>
          <p className="muted">
            <b>{en ? "The limit" : "El límite"}:</b> {c.limit[ui]}
          </p>
        </section>
      ))}
      <p className="note">{en ? "Sources checked on 30 December 2026." : "Fuentes comprobadas el 30 de diciembre de 2026."}</p>
    </section>
  );
}
