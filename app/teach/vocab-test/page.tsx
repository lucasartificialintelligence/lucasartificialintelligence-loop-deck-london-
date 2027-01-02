/** Vocabulary test sheet (2 Jan 2027, the twelfth set). */
import type { Metadata } from "next";
import { VocabTest } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Vocabulary test sheet · Loop Deck" };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>📝 Vocabulary test sheet</h1>
      <p className="lead">From any subject topic, with the answers on a separate page.</p>
      <VocabTest />
    </section>
  );
}
