/** Native-review queue (1 Jan 2027, the tenth set). Studio tool: nothing leaves this browser. */
import type { Metadata } from "next";
import { NativeReview } from "@/components/Tenth2";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Native-review queue · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>✅ Native-review queue</h1>
      <p className="lead">Lines waiting for a native speaker's check, with a count per pack.</p>
      <NativeReview />
    </section>
  );
}
