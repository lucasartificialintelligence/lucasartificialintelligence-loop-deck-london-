/** The owner's native-review tool (30 Dec, #29). Not linked for learners; noindex. */
import type { Metadata } from "next";
import { PhraseReview } from "@/components/ProductExtras";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Native review · Studio · Loop Deck", robots: { index: false, follow: false } };

export default function StudioPhrases() {
  return (
    <section className="mk">
      <h1>✅ Native review</h1>
      <p className="lead">Every phrase on the printables and in the real-life scenes, so a native speaker can check them before anything goes into schools.</p>
      <PhraseReview />
    </section>
  );
}
