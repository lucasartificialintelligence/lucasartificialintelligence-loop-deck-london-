/** Describe the picture (1 Jan, the seventh set). /describe: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { DescribePicture } from "@/components/Drills7";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Describe the picture · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>
        🖼️ {en ? "Describe the picture" : "Describe la imagen"}
      </h1>
      <p className="lead">{en ? "A drawn scene: say what you see." : "Una escena dibujada: di lo que ves."}</p>
      <DescribePicture course={course} />
    </section>
  );
}
