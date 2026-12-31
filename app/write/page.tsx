/** Write it, check it (31 Dec, the sixth set). /write: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { WritingCheck } from "@/components/More6";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Write it, check it · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>
        ✍️ {en ? "Write it, check it" : "Escríbelo y revísalo"}
      </h1>
      <p className="lead">{en ? "Write a short message; common slips are pointed out as you type." : "Escribe un mensaje corto; los fallos típicos aparecen mientras escribes."}</p>
      <WritingCheck course={course} />
    </section>
  );
}
