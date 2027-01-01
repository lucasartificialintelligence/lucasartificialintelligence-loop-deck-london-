/** Question or statement? (26 Dec, #16): /tune for the English course, /tune?c=es for Spanish. */
import type { Metadata } from "next";
import TuneDrill from "@/components/TuneDrill";
import { TuneTrace } from "@/components/Eighth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Question or statement? · Loop Deck", description: "Hear and say the rise of a question and the fall of a statement." };

export default async function TunePage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const es = (await searchParams).c === "es";
  // 1 Jan (#11): after the ear and voice parts, a live drawing of your voice's rise and fall, with the cases that fall.
  return (
    <>
      <TuneDrill course={es ? "es" : "en"} />
      <section className="mk">
        <TuneTrace course={es ? "es" : "en"} />
      </section>
    </>
  );
}
