/** Microphone and voice help (31 Dec, the fifth set). */
import type { Metadata } from "next";
import { MicHelp } from "@/components/More5";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Microphone and voice help · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🛠️ {en ? "Microphone and voice help" : "Ayuda con el micrófono y la voz"}
      </h1>
      <p className="lead">{en ? "Step by step: what's working, what isn't, and how to fix it on your phone or computer." : "Paso a paso: qué funciona, qué no y cómo arreglarlo en tu móvil u ordenador."}</p>
      <MicHelp course={course} />
    </section>
  );
}
