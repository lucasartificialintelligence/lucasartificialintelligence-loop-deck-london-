/** Bank and money (2 Jan 2027, the eleventh set). /bank: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { LineSets } from "@/components/Tenth";
import { LIFE_ADMIN } from "@/content/eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Bank and money · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>🏦 {en ? "Bank and money" : "El banco y el dinero"}</h1>
      <p className="lead">{en ? "Opening an account and a lost card. Never real details." : "Abrir una cuenta y una tarjeta perdida. Nunca datos reales."}</p>
      <LineSets course={course} sets={LIFE_ADMIN.bank[course]} />
    </section>
  );
}
