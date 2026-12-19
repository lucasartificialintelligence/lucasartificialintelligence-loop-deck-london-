"use client";
/**
 * The 30-second sound check, before Lesson 1: are the earphones working, will the mic open (explained first, then the
 * browser asks), can the phone hear you, and how the earphone buttons drive the lesson. Finds iPhone permission and
 * Bluetooth surprises before a lesson does.
 */
import { useState } from "react";
import { audioCtx, speak } from "@/lib/audio";
import { loadSettings } from "@/lib/store";
import MicTest from "@/components/MicTest";

export default function SoundCheck() {
  const [step, setStep] = useState<"start" | "ears">("start");
  const st = () => loadSettings();
  const ears = async () => {
    audioCtx();
    setStep("ears");
    const sig = new AbortController().signal;
    await speak("¿Me oyes bien por los auriculares?", { lang: "es", voice: "guide", flavour: st().flavour, rate: 1, signal: sig }).catch(() => {});
    await speak("Hiya! Can you hear me?", { lang: "en", voice: "local", flavour: st().flavour, rate: 1, signal: sig }).catch(() => {});
  };
  return (
    <>
      <h1>Prueba de sonido</h1>
      <p className="note">Treinta segundos, una sola vez: así la primera lección no te sorprende.</p>
      <section className="card">
        <h3>1. Auriculares</h3>
        <p className="note">Ponte los auriculares y sube el volumen.</p>
        <button className="btn" onClick={() => void ears()}>
          ▶ Escuchar dos voces
        </button>
        {step !== "start" && <p className="note">¿Las oíste en los auriculares? Si sonaron por el altavoz del móvil, desconecta y vuelve a conectar los auriculares.</p>}
      </section>
      <section className="card">
        <h3>2. Micrófono</h3>
        <p className="note">Ahora el navegador te pedirá el micrófono. Loop Deck no guarda grabaciones de tu voz.</p>
        {/* The test that also picks the way of listening that works on this device (19 Dec). */}
        <MicTest ui="es" learn="en" />
      </section>
      <section className="card">
        <h3>3. Los botones de los auriculares</h3>
        <ul>
          <li>Un toque: pausa o sigue.</li>
          <li>Doble toque: «ya estoy listo», o la siguiente parte.</li>
          <li>Triple toque: repite esta parte.</li>
        </ul>
        <p className="note">Y con la voz: «otra vez», «más despacio», «no sé», «salta», «guarda esta».</p>
        <a className="btn" href="/lesson/l01">
          ▶ Empezar la lección 1
        </a>
      </section>
    </>
  );
}
