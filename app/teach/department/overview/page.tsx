/** Department overview (1 Jan 2027, the ninth set). Seat numbers only, on the teacher's device. */
import type { Metadata } from "next";
import { DepartmentOverview } from "@/components/Teacher9";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Department overview · Loop Deck" };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🏫 Department overview</h1>
      <p className="lead">Every class's heatmap in one table, merged in your browser.</p>
      <DepartmentOverview />
    </section>
  );
}
