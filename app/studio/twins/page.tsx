/** Missing twins (2 Jan 2027, the twelfth set). */
import type { Metadata } from "next";
import { StudioChecks } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Missing twins · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>👯 Missing twins</h1>
      <p className="lead">Sets with a different number of items on the two courses.</p>
      <StudioChecks which="twins" />
    </section>
  );
}
