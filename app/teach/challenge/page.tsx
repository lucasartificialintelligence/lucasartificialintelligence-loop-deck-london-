/** Class challenge week (1 Jan 2027, the ninth set). Seat numbers only, on the teacher's device. */
import type { Metadata } from "next";
import { ChallengeWeek } from "@/components/Teacher9";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Class challenge week · Loop Deck" };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🏁 Class challenge week</h1>
      <p className="lead">A shared target for the whole class, tallied by seat number. No league table.</p>
      <ChallengeWeek />
    </section>
  );
}
