/** Sound natural: fillers (31 Dec, the fifth set). */
import type { Metadata } from "next";
import { Fillers } from "@/components/More5";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Sound natural: fillers · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk-index">
      <h1>
        💬 {en ? "Sound natural: fillers" : "Suena natural: muletillas"}
      </h1>
      <p className="lead">{en ? "The little words people use to think, soften and keep a chat going." : "Las palabritas que se usan para pensar, suavizar y mantener una charla."}</p>
      <Fillers course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
