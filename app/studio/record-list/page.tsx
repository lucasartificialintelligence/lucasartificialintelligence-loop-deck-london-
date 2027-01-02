/** Lines to record (2 Jan 2027, the eleventh set). */
import type { Metadata } from "next";
import { RecordList } from "@/components/Eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Lines to record · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🎙️ Lines to record</h1>
      <p className="lead">Every pack line still on a device voice, grouped by pack, as a script.</p>
      <RecordList />
    </section>
  );
}
