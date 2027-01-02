/** Translation consistency (2 Jan 2027, the twelfth set). */
import type { Metadata } from "next";
import { StudioChecks } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Translation consistency · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🔁 Translation consistency</h1>
      <p className="lead">The same line translated differently in different packs.</p>
      <StudioChecks which="clash" />
    </section>
  );
}
