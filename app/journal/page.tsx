/** Spoken journal (31 Dec, the fifth set). */
import type { Metadata } from "next";
import { Journal } from "@/components/More5";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Spoken journal · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        📝 {en ? "Spoken journal" : "Diario hablado"}
      </h1>
      <p className="lead">{en ? "Three sentences about your day, out loud. Only the number of words is kept, never what you said." : "Tres frases sobre tu día, en voz alta. Solo se guarda el número de palabras, nunca lo que dijiste."}</p>
      <Journal course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
