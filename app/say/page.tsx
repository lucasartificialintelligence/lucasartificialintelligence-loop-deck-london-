/** /say?c=es&k=3 (a take-home card) or /say?c=es&t=phrase: one phrase to hear and say at home (30 Dec, #23). */
import type { Metadata } from "next";
import { homePhrase } from "@/lib/say";
import SayAtHome from "@/components/SayAtHome";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Say it at home · Loop Deck", robots: { index: false } };

export default async function SayPage({ searchParams }: { searchParams: Promise<{ c?: string; k?: string; t?: string }> }) {
  const sp = await searchParams;
  const course = sp.c === "es" ? "es" : "en";
  const en = course === "es";
  const text = homePhrase(course, sp.k, sp.t);
  return (
    <section className="mk">
      <h1>🏠 {en ? "Say it at home" : "Dilo en casa"}</h1>
      <section className="card">{text ? <SayAtHome text={text} course={course} /> : <p>{en ? "This link has no phrase." : "Este enlace no tiene frase."}</p>}</section>
      <p className="note">{en ? "From a Loop Deck take-home card. Nothing is saved; the 🎙️ button listens only when you tap it." : "De una tarjeta para casa de Loop Deck. No se guarda nada; el botón 🎙️ solo escucha cuando lo pulsas."}</p>
    </section>
  );
}
