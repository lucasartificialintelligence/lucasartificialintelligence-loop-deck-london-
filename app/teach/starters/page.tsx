/** Five-minute starters (1 Jan, the seventh set). Spanish course by default; ?c=en for the English course. */
import type { Metadata } from "next";
import { Starters } from "@/components/Teacher7";
import PrintNow from "@/components/PrintNow";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Five-minute starters · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "en" ? "en" : "es";
  return (
    <section className="mk" lang="en">
      <h1>⚡ Five-minute starters</h1>
      <p className="lead">A speaking warm-up for the start of a lesson.</p>
      <p className="row noprint">
        <a className={`rp-chip small ${course === "es" ? "on" : ""}`} href="/teach/starters">Spanish course</a>
        <a className={`rp-chip small ${course === "en" ? "on" : ""}`} href="/teach/starters?c=en">Curso de inglés</a>
        <PrintNow label="Print" />
      </p>
      <Starters course={course} />
    </section>
  );
}
