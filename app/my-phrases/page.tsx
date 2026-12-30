import type { Metadata } from "next";
import { MyPhrases } from "@/components/LearnerExtras";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "My phrases · Loop Deck", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1 className="no-print">⭐ {en ? "My phrases" : "Mis frases"}</h1>
      <p className="lead no-print">{en ? "Save the lines you want for your own life. Practise them here, and send them to your review." : "Guarda las frases que quieras para tu vida. Practícalas aquí y mándalas a tu repaso."}</p>
      <section className="card">
        <MyPhrases course={course} />
      </section>
    </section>
  );
}
