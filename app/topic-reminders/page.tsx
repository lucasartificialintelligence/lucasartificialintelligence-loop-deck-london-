/** Topic reminders (2 Jan 2027, the thirteenth set). /topic-reminders: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { TopicReminders } from "@/components/Thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Topic reminders · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>📅 {en ? "Topic reminders" : "Recordatorios por tema"}</h1>
      <p className="lead">{en ? "A day for each thing, in your own calendar." : "Un día para cada cosa, en tu propio calendario."}</p>
      <TopicReminders course={course} />
    </section>
  );
}
