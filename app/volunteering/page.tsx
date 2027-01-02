/** Volunteering and clubs (2 Jan 2027, the eleventh set). /volunteering: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { LineSets } from "@/components/Tenth";
import { LIFE_ADMIN } from "@/content/eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Volunteering and clubs · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🤲 {en ? "Volunteering and clubs" : "Voluntariado y clubes"}</h1>
      <p className="lead">{en ? "Joining in where you live." : "Apuntarte a cosas donde vives."}</p>
      <LineSets course={course} sets={LIFE_ADMIN.volunteering[course]} />
    </section>
  );
}
