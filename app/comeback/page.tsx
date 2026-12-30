import type { Metadata } from "next";
import { Comeback } from "@/components/LearnerExtras";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Welcome back: a 5-minute warm-up · Loop Deck", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1 className="no-print">🌱 {en ? "Welcome back: a 5-minute warm-up" : "Bienvenido: calentamiento de 5 minutos"}</h1>
      <p className="lead no-print">{en ? "A few lines you'd already got, to start easy, then two to try again. No catching up, no guilt." : "Unas frases que ya sabías, para empezar fácil, y luego dos para intentar otra vez. Sin ponerse al día, sin culpa."}</p>
      <section className="card">
        <Comeback course={course} />
      </section>
    </section>
  );
}
