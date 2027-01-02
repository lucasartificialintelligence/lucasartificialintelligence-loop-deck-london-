/** Shopping-list relay (2 Jan 2027, the twelfth set). /shopping-relay: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { ShoppingRelay } from "@/components/Twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Shopping-list relay · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🛒 {en ? "Shopping-list relay" : "Relevo de la lista de la compra"}</h1>
      <p className="lead">{en ? "Hear a list, say it back in order." : "Oye una lista y repítela en orden."}</p>
      <ShoppingRelay course={course} />
    </section>
  );
}
