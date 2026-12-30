/** My pocket phrasebook (30 Dec, the third 30). */
import type { Metadata } from "next";
import { Phrasebook } from "@/components/More3";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "My pocket phrasebook · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        📒 {en ? "My pocket phrasebook" : "Mi librito de frases"}
      </h1>
      <p className="lead">{en ? "Your saved phrases on one sheet that folds into an 8-page booklet for your pocket." : "Tus frases guardadas en una hoja que se dobla en un librito de 8 páginas para el bolsillo."}</p>
      <Phrasebook course={course} />
    </section>
  );
}
