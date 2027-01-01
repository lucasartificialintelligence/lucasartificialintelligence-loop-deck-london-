/** End-of-term speaking report (1 Jan 2027, the ninth set). Seat numbers only, on the teacher's device. */
import type { Metadata } from "next";
import { TermReport } from "@/components/Teacher9";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "End-of-term speaking report · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "en" ? "en" : "es";
  return (
    <section className="mk" lang="en">
      <h1>📝 End-of-term speaking report</h1>
      <p className="lead">A card per seat from your /teach/assess marks, ready to print.</p>
      <TermReport course={course} />
    </section>
  );
}
