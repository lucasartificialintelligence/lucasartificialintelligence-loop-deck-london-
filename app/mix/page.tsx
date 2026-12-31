/** Daily mix (31 Dec, the fifth set). */
import type { Metadata } from "next";
import { DailyMix } from "@/components/More5";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Daily mix · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🎛️ {en ? "Daily mix" : "Mezcla del día"}
      </h1>
      <p className="lead">{en ? "Ten lines from lessons you've already done, mixed up. Mixing helps them stick." : "Diez frases de lecciones que ya has hecho, mezcladas. Mezclar ayuda a que se queden."}</p>
      <DailyMix course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
