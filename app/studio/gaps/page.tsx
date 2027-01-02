/** Content gaps (1 Jan 2027, the tenth set). Studio tool: nothing leaves this browser. */
import type { Metadata } from "next";
import { ContentGaps } from "@/components/Tenth2";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Content gaps · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🕳️ Content gaps</h1>
      <p className="lead">Topics with the fewest lines on each course.</p>
      <ContentGaps />
    </section>
  );
}
