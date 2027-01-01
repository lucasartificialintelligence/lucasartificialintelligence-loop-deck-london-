/** Say it another way (1 Jan, the seventh set). /another-way: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { AnotherWay } from "@/components/Drills7";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Say it another way · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>
        ⏪ {en ? "Say it another way" : "Dilo de otra forma"}
      </h1>
      <p className="lead">{en ? "The same line for yesterday, then for tomorrow." : "La misma frase en pasado y en futuro."}</p>
      <AnotherWay course={course} />
    </section>
  );
}
