/** Pattern ladder (31 Dec, the fifth set). */
import type { Metadata } from "next";
import { PatternLadder } from "@/components/More5";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Pattern ladder · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🪜 {en ? "Pattern ladder" : "Escalera de estructuras"}
      </h1>
      <p className="lead">{en ? "One structure in five steps: repeat it, swap a word, change it, ask with it, then use it your own way." : "Una estructura en cinco pasos: repítela, cambia una palabra, transfórmala, pregunta con ella y úsala a tu manera."}</p>
      <PatternLadder course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
