/** Homework code (2 Jan 2027, the eleventh set). /homework-code: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { HomeworkCode } from "@/components/Eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Homework code · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🔑 {en ? "Homework code" : "Código de deberes"}</h1>
      <p className="lead">{en ? "Type the code your teacher gave you." : "Escribe el código que te dio tu profesor."}</p>
      <HomeworkCode course={course} />
    </section>
  );
}
