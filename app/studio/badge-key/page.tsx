/** Switching on verifiable badges (31 Dec): the owner makes the signing key here. Not linked for learners; noindex. */
import type { Metadata } from "next";
import BadgeKey from "@/components/BadgeKey";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Switch on verifiable badges · Loop Deck studio", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🔑 Switch on verifiable badges</h1>
      <p className="lead">Verifiable badges stay off until Loop Deck has a signing key. Making one is free, and no paid service is involved.</p>
      <BadgeKey />
    </section>
  );
}
