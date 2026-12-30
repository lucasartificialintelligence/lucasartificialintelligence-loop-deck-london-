/** Letter to parents (30 Dec, the third 30). */
import type { Metadata } from "next";
import { ParentLetter } from "@/components/TeacherMore3";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Letter to parents · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk-index">
      <p className="noprint">
        <a href={`/teach${course === "es" ? "?c=es" : ""}`}>{en ? "← For teachers" : "← Para profesores"}</a>
      </p>
      <h1>
        ✉️ {en ? "Letter to parents" : "Carta a las familias"}
      </h1>
      <p className="lead noprint">{en ? "A ready letter in English and Spanish side by side: what Loop Deck is, how to help at home, and the privacy rules." : "Una carta lista en inglés y español, una junto a otra: qué es Loop Deck, cómo ayudar en casa y las normas de privacidad."}</p>
      <ParentLetter course={course} />
    </section>
  );
}
