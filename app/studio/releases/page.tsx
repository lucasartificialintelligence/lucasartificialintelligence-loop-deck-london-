/** Release calendar (2 Jan 2027, the thirteenth set). */
import type { Metadata } from "next";
import { ReleaseCalendar } from "@/components/Thirteenth2";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Release calendar · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🗓️ Release calendar</h1>
      <p className="lead">Pick the day each life pack appears.</p>
      <ReleaseCalendar />
    </section>
  );
}
