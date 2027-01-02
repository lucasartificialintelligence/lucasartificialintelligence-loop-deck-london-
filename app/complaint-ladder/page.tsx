/** Complaint ladder (1 Jan 2027, the tenth set). /complaint-ladder: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { ComplaintLadder } from "@/components/Tenth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Complaint ladder · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>📢 {en ? "Complaint ladder" : "Escalera de quejas"}</h1>
      <p className="lead">{en ? "From polite to firm, calmly." : "De educado a firme, con calma."}</p>
      <ComplaintLadder course={course} />
    </section>
  );
}
