/** Portuguese conversations (2 Jan 2027, the eleventh set). */
import type { Metadata } from "next";
import { PtTalk } from "@/components/Eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Portuguese conversations · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🇵🇹 Portuguese conversations (pilot)</h1>
      <p className="lead">Three short conversations: answer out loud and the conversation follows what you say.</p>
      <PtTalk />
    </section>
  );
}
