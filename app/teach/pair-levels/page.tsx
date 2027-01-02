/** Three-level pair cards (2 Jan 2027, the thirteenth set). Spanish course by default; ?c=en for the English course. */
import type { Metadata } from "next";
import { LevelPairCards } from "@/components/Thirteenth2";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Three-level pair cards · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "en" ? "en" : "es";
  return (
    <section className="mk" lang="en">
      <h1>🎚️ Three-level pair cards</h1>
      <p className="lead">Easy, standard and stretch versions of each role, ready to print.</p>
      <p className="row no-print">
        <a className={`rp-chip small ${course === "es" ? "on" : ""}`} href="/teach/pair-levels">Spanish course</a>
        <a className={`rp-chip small ${course === "en" ? "on" : ""}`} href="/teach/pair-levels?c=en">English course</a>
      </p>
      <LevelPairCards course={course} />
    </section>
  );
}
