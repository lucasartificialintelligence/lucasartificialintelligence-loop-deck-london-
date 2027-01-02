/** Subject cover lesson (2 Jan 2027, the eleventh set). */
import type { Metadata } from "next";
import { CoverSubjects } from "@/components/Eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Subject cover lesson · Loop Deck" };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>📦 Cover lesson for any subject topic</h1>
      <p className="lead">A printable 30-minute speaking lesson for any adult covering the class.</p>
      <CoverSubjects />
    </section>
  );
}
