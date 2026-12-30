import type { Metadata } from "next";
import { Certificates } from "@/components/LearnerExtras";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Your certificates · Loop Deck", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1 className="no-print">🏅 {en ? "Your certificates" : "Tus certificados"}</h1>
      <p className="lead no-print">{en ? "One for every stage badge you've earned. Print it or save it as a PDF." : "Uno por cada insignia de etapa que hayas conseguido. Imprímelo o guárdalo en PDF."}</p>
      <section className="card">
        <Certificates course={course} />
      </section>
    </section>
  );
}
