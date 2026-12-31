/** Word partners (31 Dec, the fifth set). */
import type { Metadata } from "next";
import { Partners } from "@/components/More5";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Word partners · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🤝 {en ? "Word partners" : "Palabras que van juntas"}
      </h1>
      <p className="lead">{en ? "Which words go together? The pairings learners get wrong most." : "¿Qué palabras van juntas? Las combinaciones en las que más se falla."}</p>
      <Partners course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
