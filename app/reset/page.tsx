/** January reset (1 Jan 2027, the ninth set). /reset: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { JanuaryReset } from "@/components/Ninth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "January reset · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🗓️ {en ? "January reset" : "Reinicio de enero"}</h1>
      <p className="lead">{en ? "Thirty small things, in any order. No streak to break." : "Treinta cosas pequeñas, en cualquier orden. Sin rachas."}</p>
      <JanuaryReset course={course} />
    </section>
  );
}
