/** Word of the day (2 Jan 2027, the twelfth set). */
import type { Metadata } from "next";
import { WordOfDay } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Word of the day · Loop Deck" };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🌟 Word of the day</h1>
      <p className="lead">One subject word a day, the same for everyone, in both languages. Put it on the board.</p>
      <WordOfDay />
    </section>
  );
}
