/** Parents' evening phrases (31 Dec, the fifth set). */
import type { Metadata } from "next";
import { PARENTS_EVENING } from "@/content/more-5";
import { PhraseGroups } from "@/components/More4";
import PrintNow from "@/components/PrintNow";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Parents' evening phrases · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk-index">
      <h1>
        👨‍👩‍👧 {en ? "Parents' evening phrases" : "Frases para la reunión con las familias"}
      </h1>
      <p className="lead">{en ? "For teachers meeting families who speak the other language: welcome, good news, something to work on, closing." : "Para profesores que reciben a familias que hablan el otro idioma: bienvenida, buenas noticias, algo que mejorar y despedida."}</p>
      <PhraseGroups course={course} groups={PARENTS_EVENING[course]} />
      <p className="noprint">
        <PrintNow label={en ? "Print the phrases" : "Imprime las frases"} />
      </p>
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
