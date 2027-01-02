/** Official calls (2 Jan 2027, the twelfth set). /official-calls: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { LineSets } from "@/components/Tenth";
import { OFFICIAL } from "@/content/twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Official calls · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🏛️ {en ? "Official calls" : "Llamadas oficiales"}</h1>
      <p className="lead">{en ? "The council, bins and appointments." : "El ayuntamiento, la basura y las citas."}</p>
      <LineSets course={course} sets={OFFICIAL[course]} />
    </section>
  );
}
