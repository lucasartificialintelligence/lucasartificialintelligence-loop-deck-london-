/** Choose-your-story (1 Jan 2027, the ninth set #9): an audio story where what you say changes the plot. Same engine as /conversations. */
import type { Metadata } from "next";
import { BranchTalk } from "@/components/Eighth";
import { STORIES_CHOICE } from "@/content/conversations-more";
import RepairGate from "@/components/RepairGate";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Choose-your-story · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>📖 {en ? "A story you steer" : "Una historia que diriges tú"}</h1>
      <p className="lead">{en ? "Listen, then say what you do. Your answer decides what happens next." : "Escucha y di qué haces. Tu respuesta decide qué pasa después."}</p>
      <RepairGate course={course}>
        <BranchTalk course={course} branches={STORIES_CHOICE[course]} />
      </RepairGate>
    </section>
  );
}
