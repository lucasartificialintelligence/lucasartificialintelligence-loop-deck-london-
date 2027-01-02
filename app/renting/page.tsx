/** Renting and bills (2 Jan 2027, the eleventh set). /renting: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { LineSets } from "@/components/Tenth";
import { LIFE_ADMIN } from "@/content/eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Renting and bills · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🏠 {en ? "Renting and bills" : "El alquiler y las facturas"}</h1>
      <p className="lead">{en ? "Calling the landlord, meter readings, a wrong bill." : "Llamar al casero, los contadores, una factura mal."}</p>
      <LineSets course={course} sets={LIFE_ADMIN.renting[course]} />
    </section>
  );
}
