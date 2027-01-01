/** A bad phone line (1 Jan, the seventh set). /bad-line: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { BadLine } from "@/components/Drills7";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "A bad phone line · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>
        📞 {en ? "A bad phone line" : "Mala línea"}
      </h1>
      <p className="lead">{en ? "Calls and intercoms with a crackle: catch it, then check it back." : "Llamadas y porteros con ruido: entiéndelo y confírmalo."}</p>
      <BadLine course={course} />
    </section>
  );
}
