/** Hairdresser, gym, dry cleaner (2 Jan 2027, the twelfth set). /services: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { LineSets } from "@/components/Tenth";
import { SERVICES } from "@/content/twelfth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Hairdresser, gym, dry cleaner · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>💇 {en ? "Hairdresser, gym, dry cleaner" : "Peluquería, gimnasio, tintorería"}</h1>
      <p className="lead">{en ? "The customer side of everyday services." : "El lado del cliente en los servicios de todos los días."}</p>
      <LineSets course={course} sets={SERVICES[course]} />
    </section>
  );
}
