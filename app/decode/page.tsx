/** Fast-speech decoder (31 Dec, the fifth set). */
import type { Metadata } from "next";
import { Decoder } from "@/components/More5";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Fast-speech decoder · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        ⚡ {en ? "Fast-speech decoder" : "Descifra el habla rápida"}
      </h1>
      <p className="lead">{en ? "Real people talk fast and run words together. Hear it at full speed and pick what was really said." : "La gente real habla rápido y une las palabras. Óyelo a toda velocidad y elige lo que se dijo de verdad."}</p>
      <Decoder course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
