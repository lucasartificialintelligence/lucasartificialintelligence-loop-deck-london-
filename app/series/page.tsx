/** The flat: an audio series (30 Dec, the second 30). */
import type { Metadata } from "next";
import { Series } from "@/components/More2";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "The flat: an audio series · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        📻 {en ? "The flat: an audio series" : "El piso: una serie de audio"}
      </h1>
      <p className="lead">{en ? "Six short episodes about Alex and the flatmates. Listen, then it's your turn to speak." : "Seis episodios cortos sobre Alex y sus compañeros de piso. Escucha y luego te toca hablar."}</p>
      <Series course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
