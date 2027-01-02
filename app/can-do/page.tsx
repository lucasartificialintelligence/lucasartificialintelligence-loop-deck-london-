/** Can I do it? (1 Jan 2027, the tenth set). /can-do: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { CanDo } from "@/components/Tenth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Can I do it? · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>✅ {en ? "Can I do it?" : "¿Lo sé hacer?"}</h1>
      <p className="lead">{en ? "Real things you can do, ticked as you do them here." : "Cosas reales que sabes hacer, marcadas al hacerlas aquí."}</p>
      <CanDo course={course} />
    </section>
  );
}
