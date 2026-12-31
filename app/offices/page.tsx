/** At the official office (31 Dec, the fifth set). */
import type { Metadata } from "next";
import { OFFICES } from "@/content/more-5";
import { PhraseGroups } from "@/components/More4";
import PrintNow from "@/components/PrintNow";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "At the official office · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk-index">
      <h1>
        🏛️ {en ? "At the official office" : "En la oficina oficial"}
      </h1>
      <p className="lead">{en ? "Phrases for counters, forms and paperwork. Phrases only: for the rules, ask the office itself." : "Frases para mostradores, formularios y trámites. Solo frases: para las normas, pregunta en la propia oficina."}</p>
      <PhraseGroups course={course} groups={OFFICES[course]} />
      <p className="noprint">
        <PrintNow label={en ? "Print the phrases" : "Imprime las frases"} />
      </p>
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
