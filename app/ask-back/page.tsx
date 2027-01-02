/** Ask one back (1 Jan 2027, the tenth set). /ask-back: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { AskBack } from "@/components/Tenth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Ask one back · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🔄 {en ? "Ask one back" : "Pregunta tú también"}</h1>
      <p className="lead">{en ? "Keep a conversation going: answer, then ask." : "Para que la conversación siga: contesta y pregunta."}</p>
      <AskBack course={course} />
    </section>
  );
}
