/** Spell it out loud (30 Dec, the third 30). */
import type { Metadata } from "next";
import { SpellIt } from "@/components/More3";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Spell it out loud · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🔤 {en ? "Spell it out loud" : "Deletréalo en voz alta"}
      </h1>
      <p className="lead">{en ? "Names, postcodes and emails, letter by letter: understand them when someone spells, and spell your own." : "Nombres, códigos postales y emails, letra a letra: entiéndelos cuando te los deletrean y deletrea los tuyos."}</p>
      <SpellIt course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
