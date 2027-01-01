/** Your coach notes (1 Jan 2027, the ninth set). /coach: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { Coach } from "@/components/Ninth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Your coach notes · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🧑‍🏫 {en ? "Your coach notes" : "Tus notas del entrenador"}</h1>
      <p className="lead">{en ? "The slips the phone hears most, with a fix for each." : "Los despistes que más oye el móvil, con un arreglo para cada uno."}</p>
      <Coach course={course} />
    </section>
  );
}
