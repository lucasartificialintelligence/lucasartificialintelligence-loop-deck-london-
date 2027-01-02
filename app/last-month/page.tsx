/** This time last month (2 Jan 2027, the twelfth set). /last-month: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { LastMonth } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "This time last month · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>📅 {en ? "This time last month" : "Hace un mes"}</h1>
      <p className="lead">{en ? "The lines you found hard a month ago. Try them now." : "Las frases que te costaron hace un mes. Pruébalas ahora."}</p>
      <LastMonth course={course} />
    </section>
  );
}
