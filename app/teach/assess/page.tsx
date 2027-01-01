/** Timed speaking assessment (1 Jan, the seventh set). Spanish course by default; ?c=en for the English course. */
import type { Metadata } from "next";
import { Assess } from "@/components/Teacher7";
import PrintNow from "@/components/PrintNow";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Timed speaking assessment · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "en" ? "en" : "es";
  return (
    <section className="mk" lang="en">
      <h1>⏱️ Timed speaking assessment</h1>
      <p className="lead">Seat by seat: a prompt, sixty seconds, and your 1–4 marks on four criteria. Kept on this device.</p>
      <p className="row noprint">
        <a className={`rp-chip small ${course === "es" ? "on" : ""}`} href="/teach/assess">Spanish course</a>
        <a className={`rp-chip small ${course === "en" ? "on" : ""}`} href="/teach/assess?c=en">Curso de inglés</a>
        <PrintNow label="Print" />
      </p>
      <Assess course={course} />
    </section>
  );
}
