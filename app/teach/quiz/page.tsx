/** Seat-code class quiz (1 Jan 2027, the tenth set). Teacher tool: nothing leaves this browser. */
import type { Metadata } from "next";
import { ClassQuiz } from "@/components/Tenth2";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Seat-code class quiz · Loop Deck" };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🙋 Seat-code class quiz</h1>
      <p className="lead">Ask aloud, cold call by seat number, mark ✓ or not yet. Spoken answers, marked by you.</p>
      <ClassQuiz />
    </section>
  );
}
