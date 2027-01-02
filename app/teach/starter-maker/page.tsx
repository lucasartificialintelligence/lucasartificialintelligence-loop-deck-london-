/** Lesson starter maker (1 Jan 2027, the tenth set). Teacher tool: nothing leaves this browser. */
import type { Metadata } from "next";
import { StarterMaker } from "@/components/Tenth2";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Lesson starter maker · Loop Deck" };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>⏱️ Lesson starter maker</h1>
      <p className="lead">A five-minute speaking starter from any subject topic.</p>
      <StarterMaker />
    </section>
  );
}
