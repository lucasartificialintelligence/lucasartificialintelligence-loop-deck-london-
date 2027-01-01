/** Conversations that listen (1 Jan, the eighth set). /conversations: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { BranchTalk } from "@/components/Eighth";
import RepairGate from "@/components/RepairGate";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Conversations that listen · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🗨️ {en ? "Conversations that listen" : "Conversaciones que te escuchan"}</h1>
      <p className="lead">{en ? "Answer out loud and the conversation goes where your answer takes it." : "Contesta en voz alta y la conversación va por donde la lleve tu respuesta."}</p>
      <RepairGate course={course}>
        <BranchTalk course={course} />
      </RepairGate>
    </section>
  );
}
