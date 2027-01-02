/** Voicemails: get the detail (2 Jan 2027, the twelfth set). /voicemails: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { VoicemailDetail } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Voicemails: get the detail · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>📱 {en ? "Voicemails: get the detail" : "Mensajes de voz: pilla el dato"}</h1>
      <p className="lead">{en ? "Hear the message, say back the key detail." : "Escucha el mensaje y di el dato clave."}</p>
      <VoicemailDetail course={course} />
    </section>
  );
}
