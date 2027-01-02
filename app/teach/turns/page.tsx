/** Speaking turns (2 Jan 2027, the twelfth set). */
import type { Metadata } from "next";
import { TurnTally } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Speaking turns · Loop Deck" };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🗣️ Speaking turns</h1>
      <p className="lead">Tap when a seat speaks. See who hasn't had a turn yet. No ranking.</p>
      <TurnTally />
    </section>
  );
}
