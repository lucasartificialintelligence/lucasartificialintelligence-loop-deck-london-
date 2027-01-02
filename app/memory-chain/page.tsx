/** Memory chain (2 Jan 2027, the twelfth set). /memory-chain: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { MemoryChain } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Memory chain · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🧠 {en ? "Memory chain" : "Cadena de memoria"}</h1>
      <p className="lead">{en ? "«I went to the market and bought…» One more thing each round." : "«Fui al mercado y compré…» Una cosa más cada ronda."}</p>
      <MemoryChain course={course} />
    </section>
  );
}
