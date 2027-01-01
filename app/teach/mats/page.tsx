/** Speaking mats to print (1 Jan, the seventh set). Spanish course by default; ?c=en for the English course. */
import type { Metadata } from "next";
import { Mats } from "@/components/Teacher7";
import PrintNow from "@/components/PrintNow";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Speaking mats to print · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "en" ? "en" : "es";
  return (
    <section className="mk" lang="en">
      <h1>🗂️ Speaking mats to print</h1>
      <p className="lead">One page per topic: questions, sentence starters and connectors for the desk.</p>
      <p className="row noprint">
        <a className={`rp-chip small ${course === "es" ? "on" : ""}`} href="/teach/mats">Spanish course</a>
        <a className={`rp-chip small ${course === "en" ? "on" : ""}`} href="/teach/mats?c=en">Curso de inglés</a>
        <PrintNow label="Print" />
      </p>
      <Mats course={course} />
    </section>
  );
}
