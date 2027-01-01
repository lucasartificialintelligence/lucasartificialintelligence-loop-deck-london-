/** I can say this now (1 Jan, the seventh set). ?c=es for the Spanish course. */
import type { Metadata } from "next";
import { ShareCard } from "@/components/Product7";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "I can say this now · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>📤 {en ? "I can say this now" : "Ya sé decirlo"}</h1>
      <p className="lead">{en ? "Make an image of a phrase you've learnt, to share." : "Haz una imagen de una frase que ya sabes, para compartirla."}</p>
      <ShareCard course={course} />
    </section>
  );
}
