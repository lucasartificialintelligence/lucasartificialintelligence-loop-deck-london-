/** Bulk recording upload (2 Jan 2027, the thirteenth set). */
import type { Metadata } from "next";
import { BulkStems } from "@/components/Thirteenth2";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Bulk recording upload · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>📦 Bulk recording upload</h1>
      <p className="lead">A folder of recordings, each matched to its line by file name.</p>
      <BulkStems />
    </section>
  );
}
