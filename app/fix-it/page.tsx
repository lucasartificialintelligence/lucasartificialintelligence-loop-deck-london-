/** Spot the mistake (30 Dec, the third 30). */
import type { Metadata } from "next";
import { FixIt } from "@/components/More3";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Spot the mistake · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🛠️ {en ? "Spot the mistake" : "Encuentra el error"}
      </h1>
      <p className="lead">{en ? "Someone says it wrong. You say it right, then see why." : "Alguien lo dice mal. Tú lo dices bien y luego ves por qué."}</p>
      <FixIt course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
