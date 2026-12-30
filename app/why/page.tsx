/** Why cards (30 Dec, the third 30). */
import type { Metadata } from "next";
import { WhyCards } from "@/components/More3";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Why cards · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk-index">
      <h1>
        💡 {en ? "Why cards" : "Tarjetas del porqué"}
      </h1>
      <p className="lead">{en ? "One card for each slip people make most, in plain words, with three lines to say." : "Una tarjeta para cada tropiezo más común, en palabras sencillas, con tres frases para decir."}</p>
      <WhyCards course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
