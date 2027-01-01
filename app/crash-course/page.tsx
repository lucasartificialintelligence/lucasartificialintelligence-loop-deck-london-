/** 7-day crash course (1 Jan, the seventh set). ?c=es for the Spanish course. */
import type { Metadata } from "next";
import { CrashCourse } from "@/components/Product7";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "7-day crash course · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>✈️ {en ? "7-day crash course" : "Curso exprés de 7 días"}</h1>
      <p className="lead">{en ? "Seven fixed sessions, finishing the day you fly." : "Siete sesiones fijas que terminan el día que vuelas."}</p>
      <CrashCourse course={course} />
    </section>
  );
}
