/** Where's the beat? (30 Dec, the third 30). */
import type { Metadata } from "next";
import { StressTap } from "@/components/More3";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Where's the beat? · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🥁 {en ? "Where's the beat?" : "¿Dónde va el golpe?"}
      </h1>
      <p className="lead">{en ? "Hear a line, tap the word said strongest, and learn what that stress means. Then say it the same way." : "Escucha una frase, toca la palabra más fuerte y aprende qué significa ese acento. Luego dila igual."}</p>
      <StressTap course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
