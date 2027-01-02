/** Portuguese review (pilot) (2 Jan 2027, the twelfth set). */
import type { Metadata } from "next";
import { PtReview } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Portuguese review (pilot) · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🇵🇹 Portuguese review (pilot)</h1>
      <p className="lead">The lines you missed come back here until you get them.</p>
      <PtReview />
    </section>
  );
}
