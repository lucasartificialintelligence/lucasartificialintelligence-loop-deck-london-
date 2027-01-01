/** Wishes and asks: «Quiero que…» (1 Jan 2027, the ninth set). /wish-if: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { WishIf } from "@/components/Ninth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Wishes and asks: «Quiero que…» · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🌟 {en ? "Wishes and asks: «Quiero que…»" : "Frases con «if»"}</h1>
      <p className="lead">{en ? "Say what you want someone to do, out loud." : "Di qué pasaría si…, en voz alta."}</p>
      <WishIf course={course} />
    </section>
  );
}
