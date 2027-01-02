/** Topic of the week (1 Jan 2027, the tenth set). Teacher tool: nothing leaves this browser. */
import type { Metadata } from "next";
import { TopicCard } from "@/components/Tenth2";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Topic of the week · Loop Deck" };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🗓️ Topic of the week</h1>
      <p className="lead">Pick a subject topic and print one card for the class: words in both languages and three lines to say.</p>
      <TopicCard />
    </section>
  );
}
