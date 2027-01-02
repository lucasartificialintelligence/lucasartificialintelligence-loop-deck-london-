/** Lesson observation sheet (2 Jan 2027, the thirteenth set). */
import type { Metadata } from "next";
import { ObservationSheet } from "@/components/Thirteenth2";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Lesson observation sheet · Loop Deck" };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>👀 Lesson observation sheet</h1>
      <p className="lead">For a colleague: who's talking, and how much is in the language being learnt.</p>
      <ObservationSheet />
    </section>
  );
}
