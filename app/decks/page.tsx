/** My decks (31 Dec, the fourth set). */
import type { Metadata } from "next";
import { MyDecks } from "@/components/More4";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "My decks · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        📇 {en ? "My decks" : "Mis barajas"}
      </h1>
      <p className="lead">{en ? "Type the phrases you need for your life, hear them read, drill them and add them to your review." : "Escribe las frases que necesitas en tu vida, óyelas, practícalas y añádelas a tu repaso."}</p>
      <MyDecks course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
