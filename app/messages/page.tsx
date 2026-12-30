/** Reply to a message (30 Dec, the third 30). */
import type { Metadata } from "next";
import { Messages } from "@/components/More3";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Reply to a message · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        💬 {en ? "Reply to a message" : "Contesta un mensaje"}
      </h1>
      <p className="lead">{en ? "Everyday messages from friends, family and work. Read it, then reply out loud like a voice note." : "Mensajes del día a día de amigos, familia y trabajo. Léelo y contesta en voz alta como un audio."}</p>
      <Messages course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
