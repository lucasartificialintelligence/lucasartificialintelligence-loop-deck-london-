/** Class soundboard (2 Jan 2027, the thirteenth set). Spanish course by default; ?c=en for the English course. */
import type { Metadata } from "next";
import { Soundboard } from "@/components/Thirteenth2";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Class soundboard · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "en" ? "en" : "es";
  return (
    <section className="mk" lang="en">
      <h1>🔊 Class soundboard</h1>
      <p className="lead">Tap a line to play it for the whole room. 🐢 plays it slowly.</p>
      <p className="row no-print">
        <a className={`rp-chip small ${course === "es" ? "on" : ""}`} href="/teach/soundboard">Spanish course</a>
        <a className={`rp-chip small ${course === "en" ? "on" : ""}`} href="/teach/soundboard?c=en">English course</a>
      </p>
      <Soundboard course={course} />
    </section>
  );
}
