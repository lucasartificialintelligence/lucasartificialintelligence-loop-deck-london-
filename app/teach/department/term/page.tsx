/** Department term pack (1 Jan 2027, the tenth set). Teacher tool: nothing leaves this browser. */
import type { Metadata } from "next";
import { DepartmentTerm } from "@/components/Tenth2";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Department term pack · Loop Deck" };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🏫 Department term pack</h1>
      <p className="lead">Every class's term marks, averaged by class, merged in your browser.</p>
      <DepartmentTerm />
    </section>
  );
}
