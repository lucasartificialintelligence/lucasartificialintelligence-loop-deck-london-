/** Parents abroad: your child's school (31 Dec, the fifth set). */
import type { Metadata } from "next";
import { PARENTS_ABROAD } from "@/content/more-5";
import { PhraseGroups } from "@/components/More4";
import PrintNow from "@/components/PrintNow";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Parents abroad: your child's school · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk-index">
      <h1>
        🏫 {en ? "Parents abroad: your child's school" : "Familias en el extranjero: el colegio de tus hijos"}
      </h1>
      <p className="lead">{en ? "Talking to your child's teacher, the school office and other parents." : "Hablar con la maestra, la secretaría y otras familias."}</p>
      <PhraseGroups course={course} groups={PARENTS_ABROAD[course]} />
      <p className="noprint">
        <PrintNow label={en ? "Print the phrases" : "Imprime las frases"} />
      </p>
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
