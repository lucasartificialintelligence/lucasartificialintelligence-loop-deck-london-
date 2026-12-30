/** Teaching log (30 Dec, the second 30). */
import type { Metadata } from "next";
import { TeachLog } from "@/components/TeacherMore";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Teaching log · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        📒 {en ? "Teaching log" : "Diario de clase"}
      </h1>
      <p className="lead">{en ? "What each group did and what's next, kept on this device. Group codes only." : "Qué hizo cada grupo y qué toca después, guardado en este aparato. Solo códigos de grupo."}</p>
      <TeachLog course={course} />
    </section>
  );
}
