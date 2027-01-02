/** Shadow a whole conversation (1 Jan 2027, the tenth set). /shadow-talk: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { ShadowTalk } from "@/components/Tenth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Shadow a whole conversation · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🎭 {en ? "Shadow a whole conversation" : "Haz de sombra en una conversación"}</h1>
      <p className="lead">{en ? "Hear both sides, then take one part at full speed." : "Escucha los dos papeles y luego haz tú uno a toda velocidad."}</p>
      <ShadowTalk course={course} />
    </section>
  );
}
