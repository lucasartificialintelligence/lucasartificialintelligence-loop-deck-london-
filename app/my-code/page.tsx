/** My result code (1 Jan, the seventh set #18): show your teacher a short code; nothing is sent. ?c=es for Spanish. */
import type { Metadata } from "next";
import { MyCode } from "@/components/Teacher7";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "My result code · Loop Deck", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🔢 {en ? "My result code" : "Mi código de resultados"}</h1>
      <p className="lead">{en ? "A short code for your teacher, with no name and nothing sent." : "Un código corto para tu profe, sin nombre y sin enviar nada."}</p>
      <MyCode course={course} />
    </section>
  );
}
