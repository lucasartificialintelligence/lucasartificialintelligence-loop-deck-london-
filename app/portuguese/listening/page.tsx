/** Portuguese listening (pilot) (2 Jan 2027, the thirteenth set). */
import type { Metadata } from "next";
import { PtListen } from "@/components/Thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Portuguese listening (pilot) · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🇵🇹 Portuguese listening (pilot)</h1>
      <p className="lead">Short announcements: listen, then answer.</p>
      <PtListen />
    </section>
  );
}
