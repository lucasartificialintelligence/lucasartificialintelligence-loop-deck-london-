/** Cross-curricular phrases (31 Dec, the fifth set). */
import type { Metadata } from "next";
import { CROSS } from "@/content/more-5";
import { PhraseGroups } from "@/components/More4";
import PrintNow from "@/components/PrintNow";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Cross-curricular phrases · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk-index">
      <h1>
        🔬 {en ? "Cross-curricular phrases" : "Frases para otras asignaturas"}
      </h1>
      <p className="lead">{en ? "Maths, science and PE in the language, for language across the school." : "Matemáticas, ciencias y educación física en el idioma, para usarlo en todo el centro."}</p>
      <PhraseGroups course={course} groups={CROSS[course]} />
      <p className="note">
        <a href={`/subjects${course === "es" ? "?c=es" : ""}`}>🎒 Full subject sets: maths, science, history and geography, KS3 and KS4, with printable word cards →</a>
      </p>
      <p className="noprint">
        <PrintNow label={en ? "Print the phrases" : "Imprime las frases"} />
      </p>
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
