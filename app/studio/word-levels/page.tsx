/** Word-level check (2 Jan 2027, the thirteenth set). */
import type { Metadata } from "next";
import { WordLevels } from "@/components/Thirteenth2";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Word-level check · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🔤 Word-level check</h1>
      <p className="lead">Words outside the 1,000 most common, line by line.</p>
      <WordLevels />
    </section>
  );
}
