/** Portuguese numbers and prices (2 Jan 2027, the twelfth set #30), on the pilot's own voice and ears. */
import type { Metadata } from "next";
import { PtPilotCourse } from "@/components/Ninth2";
import { PT_NUMBERS } from "@/content/twelfth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Portuguese numbers and prices · pilot · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🇵🇹 Numbers and prices <span className="pill">Pilot</span></h1>
      <p className="lead">Counting, prices and change, the way you'll hear them in a Lisbon shop.</p>
      <PtPilotCourse units={[{ id: "numbers2", title: "Numbers and prices", lines: PT_NUMBERS }]} />
    </section>
  );
}
