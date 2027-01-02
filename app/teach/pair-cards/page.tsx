/** Pair-work cards (2 Jan 2027, the eleventh set #26): Role A and Role B for any conversation, printable. Spanish course by default; ?c=en for the English course. */
import type { Metadata } from "next";
import { PairCards } from "@/components/Eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Pair-work cards · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "en" ? "en" : "es";
  return (
    <section className="mk" lang="en">
      <h1>👥 Pair-work cards</h1>
      <p className="lead">Role A and Role B for any of the twelve conversations, ready to print and cut.</p>
      <p className="row no-print">
        <a className={`rp-chip small ${course === "es" ? "on" : ""}`} href="/teach/pair-cards">Spanish course</a>
        <a className={`rp-chip small ${course === "en" ? "on" : ""}`} href="/teach/pair-cards?c=en">English course</a>
      </p>
      <PairCards course={course} />
    </section>
  );
}
