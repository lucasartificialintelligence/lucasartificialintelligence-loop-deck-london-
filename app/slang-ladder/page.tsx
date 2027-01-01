/** The casual ladder (1 Jan 2027, the ninth set). /slang-ladder: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { SlangLadder } from "@/components/Ninth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "The casual ladder · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🪜 {en ? "The casual ladder" : "La escalera informal"}</h1>
      <p className="lead">{en ? "The same idea, polite to very casual. Nothing rude." : "La misma idea, de educado a muy informal. Nada grosero."}</p>
      <SlangLadder course={course} />
    </section>
  );
}
