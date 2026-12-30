/** Voice check for this device (30 Dec, second 30 #23). */
import type { Metadata } from "next";
import { VoiceCheck } from "@/components/More2Home";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Voice check · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>🔊 {en ? "Voice check for this device" : "Prueba de voces de este aparato"}</h1>
      <p className="lead">{en ? "Loop Deck speaks with your phone's own voices, and they vary a lot. Hear each one and pick the one that sounds most natural to you." : "Loop Deck habla con las voces de tu móvil, y cambian mucho de uno a otro. Escucha cada una y elige la que te suene más natural."}</p>
      <VoiceCheck lang={course} ui={en ? "en" : "es"} />
    </section>
  );
}
