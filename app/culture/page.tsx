/** Culture in a minute (30 Dec, the second 30). */
import type { Metadata } from "next";
import { Culture } from "@/components/More2";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Culture in a minute · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk-index">
      <h1>
        🧭 {en ? "Culture in a minute" : "Cultura en un minuto"}
      </h1>
      <p className="lead">{en ? "Six small habits that help you fit in, each with one line to say." : "Seis costumbres pequeñas que ayudan a encajar, cada una con una frase para decir."}</p>
      <Culture course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
