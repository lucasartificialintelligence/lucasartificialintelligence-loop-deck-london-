/** Time to lock (1 Jan 2027, the ninth set). /time-to-lock: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { TimeToLock } from "@/components/Ninth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Time to lock · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🔒 {en ? "Time to lock" : "Tiempo para fijar"}</h1>
      <p className="lead">{en ? "How many tries it takes you to lock a line in." : "Cuántos intentos necesitas para fijar una frase."}</p>
      <TimeToLock course={course} />
    </section>
  );
}
