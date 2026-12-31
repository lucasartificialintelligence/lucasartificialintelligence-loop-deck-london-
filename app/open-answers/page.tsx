/** Open answers (31 Dec, the fifth set). */
import type { Metadata } from "next";
import { OpenAnswer } from "@/components/More5";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Open answers · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        💭 {en ? "Open answers" : "Respuestas libres"}
      </h1>
      <p className="lead">{en ? "Answer a real question in your own words. The phone checks you used the right tools, not that you said a set sentence." : "Contesta una pregunta real con tus palabras. El móvil comprueba que usas las herramientas adecuadas, no una frase fija."}</p>
      <OpenAnswer course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
