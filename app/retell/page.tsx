/** Tell it back (30 Dec, the third 30). */
import type { Metadata } from "next";
import { Retell } from "@/components/More3";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Tell it back · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        📖 {en ? "Tell it back" : "Cuéntalo tú"}
      </h1>
      <p className="lead">{en ? "Hear a short story, then tell it in your own words. The phone listens for the key ideas, not the exact words." : "Escucha una historia corta y cuéntala con tus palabras. El móvil busca las ideas clave, no las palabras exactas."}</p>
      <Retell course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
