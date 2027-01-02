/** Seating plan (2 Jan 2027, the twelfth set). */
import type { Metadata } from "next";
import { SeatingPlan } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Seating plan · Loop Deck" };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🪑 Seating plan</h1>
      <p className="lead">Seat numbers on a printable grid. No names are stored.</p>
      <SeatingPlan />
    </section>
  );
}
