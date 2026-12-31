/** Interpreting practice (31 Dec, the fourth set). */
import type { Metadata } from "next";
import { Interpret } from "@/components/More4";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Interpreting practice · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🔄 {en ? "Interpreting practice" : "Práctica de interpretación"}
      </h1>
      <p className="lead">{en ? "Hear it in one language, say it in the other, straight away. The voice speeds up as you get them right." : "Óyelo en un idioma y dilo en el otro, al momento. La voz se acelera cuando aciertas."}</p>
      <Interpret course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
