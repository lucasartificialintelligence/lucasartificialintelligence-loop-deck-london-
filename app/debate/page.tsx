/** Debate club (31 Dec, the fourth set). */
import type { Metadata } from "next";
import { Debate } from "@/components/More4";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Debate club · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🎤 {en ? "Debate club" : "Club de debate"}
      </h1>
      <p className="lead">{en ? "A motion, a side, four timed turns and the frames to argue with. In pairs, or play both sides alone." : "Un tema, un lado, cuatro turnos con tiempo y las frases para argumentar. Por parejas, o haz los dos lados solo."}</p>
      <Debate course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
