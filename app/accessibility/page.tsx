/** Accessibility settings for the whole app (30 Dec, #27). */
import type { Metadata } from "next";
import { A11ySettings } from "@/components/ProductExtras";
import { LiteToggle } from "@/components/More5";
import "@/styles/feat-make.css";

import SuccessSetting from "@/components/SuccessSetting";
export const metadata: Metadata = { title: "Accessibility · Loop Deck" };

export default async function A11yPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>♿ {en ? "Accessibility" : "Accesibilidad"}</h1>
      <p className="lead">{en ? "Make Loop Deck easier to read, tap and follow. Every page uses these." : "Haz Loop Deck más fácil de leer, pulsar y seguir. Todas las páginas lo usan."}</p>
      <A11ySettings course={course} />
      <LiteToggle />
      <SuccessSetting en={en} />
      <p className="note">{en ? "Every lesson also works by voice alone, and every page is checked with an automatic accessibility scan before it ships." : "Cada lección funciona también solo con la voz, y cada página pasa una revisión automática de accesibilidad antes de publicarse."}</p>
    </section>
  );
}
