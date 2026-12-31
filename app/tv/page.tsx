/** Big-screen mode (31 Dec, the fourth set). */
import type { Metadata } from "next";
import { BigScreen } from "@/components/More4";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Big-screen mode · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk-index">
      <h1>
        📺 {en ? "Big-screen mode" : "Modo pantalla grande"}
      </h1>
      <p className="lead">{en ? "Scenes and chants in huge text for a TV or a classroom screen. Play it and say each line back." : "Escenas y ritmos con letra enorme para una tele o la pantalla de clase. Dale al play y repite cada frase."}</p>
      <BigScreen course={course} />
    </section>
  );
}
