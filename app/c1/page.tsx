/** The C1 nuance lab (31 Dec, the fourth set). */
import type { Metadata } from "next";
import { NuanceLab } from "@/components/More4";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "The C1 nuance lab · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🪶 {en ? "The C1 nuance lab" : "Laboratorio de matices C1"}
      </h1>
      <p className="lead">{en ? "Softening, register, irony and the idioms people really use: the things that make you sound like yourself, not a textbook." : "Suavizar, registro, ironía y las expresiones que se usan de verdad: lo que te hace sonar a ti, no a un libro."}</p>
      <NuanceLab course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
