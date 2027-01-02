/** When the plan goes wrong (2 Jan 2027, the eleventh set). /twist-talk: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { BranchTalk } from "@/components/Eighth";
import { TWISTS } from "@/content/eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "When the plan goes wrong · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🌀 {en ? "When the plan goes wrong" : "Cuando algo sale mal"}</h1>
      <p className="lead">{en ? "A conversation where something goes wrong halfway. Sort it out, out loud." : "Una conversación en la que algo se tuerce a mitad. Arréglalo en voz alta."}</p>
      <BranchTalk course={course} branches={TWISTS[course]} />
    </section>
  );
}
