/** Moderation helper (2 Jan 2027, the thirteenth set). */
import type { Metadata } from "next";
import { Moderation } from "@/components/Thirteenth2";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Moderation helper · Loop Deck" };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>⚖️ Moderation helper</h1>
      <p className="lead">Two teachers, the same seats: see where the marks differ.</p>
      <Moderation />
    </section>
  );
}
