/** Bilingual word wall (2 Jan 2027, the twelfth set). */
import type { Metadata } from "next";
import { WordWall } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Bilingual word wall · Loop Deck" };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🧱 Bilingual word wall</h1>
      <p className="lead">Large-print word cards for the classroom wall, in both languages.</p>
      <WordWall />
    </section>
  );
}
