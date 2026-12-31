/** The teen pack (31 Dec, #12). */
import type { Metadata } from "next";
import { TEEN } from "@/content/more-4";
import { PhraseGroups } from "@/components/More4";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Teen pack · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk-index">
      <h1>🎧 {en ? "The teen pack" : "El pack para adolescentes"}</h1>
      <p className="lead">{en ? "How people your age actually talk: gaming, going out, school and how you feel. Friendly slang only." : "Cómo habla de verdad la gente de tu edad: videojuegos, salir, el insti y cómo te sientes. Solo jerga amable."}</p>
      <PhraseGroups course={course} groups={TEEN[course].map((t) => ({ head: `${t.icon} ${t.title}`, lines: t.lines }))} />
      <p className="note">{en ? "Use it in class with your teacher. The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "Úsalo en clase con tu profesor. El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
