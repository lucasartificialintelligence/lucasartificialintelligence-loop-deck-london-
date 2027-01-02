/** Quick back-and-forth (2 Jan 2027, the twelfth set). /overlap: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { Overlap } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Quick back-and-forth · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🗣️ {en ? "Quick back-and-forth" : "Ida y vuelta rápido"}</h1>
      <p className="lead">{en ? "Two people, fast, with café noise. Follow it." : "Dos personas, rápido y con ruido de cafetería. Síguelo."}</p>
      <Overlap course={course} />
    </section>
  );
}
