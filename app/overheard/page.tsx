/** Overheard (1 Jan 2027, the tenth set). /overheard: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { Overheard } from "@/components/Tenth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Overheard · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>👂 {en ? "Overheard" : "Conversaciones al vuelo"}</h1>
      <p className="lead">{en ? "Short everyday chats at real speed: get the gist." : "Charlas cortas a velocidad real: pilla la idea."}</p>
      <Overheard course={course} />
    </section>
  );
}
