/** Swap drills (30 Dec, the third 30). */
import type { Metadata } from "next";
import { SwapDrill } from "@/components/More3";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Swap drills · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🔁 {en ? "Swap drills" : "Ejercicios de cambio"}
      </h1>
      <p className="lead">{en ? "One frame, eight swaps, said as fast as you can: the quickest way to make a phrase your own." : "Una estructura, ocho cambios, dichos lo más rápido posible: la forma más rápida de hacer tuya una frase."}</p>
      <SwapDrill course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
