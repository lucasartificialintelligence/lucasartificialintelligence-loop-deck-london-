/** Echo dictation (2 Jan 2027, the thirteenth set). /echo: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { EchoDictation } from "@/components/Thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Echo dictation · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🔁 {en ? "Echo dictation" : "Dictado en eco"}</h1>
      <p className="lead">{en ? "Hear it, say it back exactly, word by word." : "Óyela y repítela exactamente, palabra por palabra."}</p>
      <EchoDictation course={course} />
    </section>
  );
}
