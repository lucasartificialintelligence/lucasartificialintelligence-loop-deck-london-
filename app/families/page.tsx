/** Word families (31 Dec, the fifth set). */
import type { Metadata } from "next";
import { Families } from "@/components/More5";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Word families · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk-index">
      <h1>
        🌳 {en ? "Word families" : "Familias de palabras"}
      </h1>
      <p className="lead">{en ? "Learn one word, get three: the verb, the thing and the person." : "Aprende una palabra y llévate tres: el verbo, la cosa y la persona."}</p>
      <Families course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
