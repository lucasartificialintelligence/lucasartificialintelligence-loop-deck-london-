/** History timeline by voice (2 Jan 2027, the twelfth set). /subjects/timeline: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { TimelineVoice } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "History timeline by voice · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>📜 {en ? "History timeline by voice" : "Línea del tiempo hablando"}</h1>
      <p className="lead">{en ? "Hear the date, say what happened." : "Oye la fecha y di qué pasó."}</p>
      <TimelineVoice course={course} />
    </section>
  );
}
