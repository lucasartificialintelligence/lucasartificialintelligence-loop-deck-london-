/** My week (30 Dec, the second 30). */
import type { Metadata } from "next";
import { MyWeek } from "@/components/More2Home";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "My week · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        📅 {en ? "My week" : "Mi semana"}
      </h1>
      <p className="lead">{en ? "Plan a little each day. Today's pick shows at the top, and you can print it for the fridge." : "Planea un poco cada día. Lo de hoy sale arriba, y puedes imprimirlo para la nevera."}</p>
      <MyWeek course={course} />
    </section>
  );
}
