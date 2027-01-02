/** Tag browser (2 Jan 2027, the thirteenth set). */
import type { Metadata } from "next";
import { TagBrowser } from "@/components/Thirteenth2";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Tag browser · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🏷️ Tag browser</h1>
      <p className="lead">Every pack line, by pack, searchable.</p>
      <TagBrowser />
    </section>
  );
}
