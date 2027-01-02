/** Car hire and petrol (2 Jan 2027, the thirteenth set). /car-hire: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { LineSets } from "@/components/Tenth";
import { CAR_HIRE } from "@/content/thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Car hire and petrol · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🚗 {en ? "Car hire and petrol" : "Alquiler de coche y gasolinera"}</h1>
      <p className="lead">{en ? "Picking up a car and filling it up." : "Recoger un coche y llenar el depósito."}</p>
      <LineSets course={course} sets={CAR_HIRE[course]} />
    </section>
  );
}
