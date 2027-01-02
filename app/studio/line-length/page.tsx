/** Line-length check (2 Jan 2027, the twelfth set). */
import type { Metadata } from "next";
import { StudioChecks } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Line-length check · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>📏 Line-length check</h1>
      <p className="lead">Lines too long to say in one breath.</p>
      <StudioChecks which="length" />
    </section>
  );
}
