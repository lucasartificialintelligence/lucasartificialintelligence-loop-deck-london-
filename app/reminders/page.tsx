/** A daily reminder (31 Dec, the sixth set). /reminders: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { Reminders } from "@/components/More6";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "A daily reminder · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>
        ⏰ {en ? "A daily reminder" : "Un recordatorio diario"}
      </h1>
      <p className="lead">{en ? "One gentle nudge at a time you choose. No streaks." : "Un aviso suave a la hora que elijas. Sin rachas."}</p>
      <Reminders course={course} />
    </section>
  );
}
