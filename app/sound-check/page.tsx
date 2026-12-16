"use client";
/**
 * The 30-second sound check, before Lesson 1: are the earphones working, will the mic open (explained first, then the
 * browser asks), can the phone hear you, and how the earphone buttons drive the lesson. Finds iPhone permission and
 * Bluetooth surprises before a lesson does.
 */
import { useEffect, useState } from "react";
import { audioCtx, speak } from "@/lib/audio";
import { audioSession, canRecognise, listen, releaseMic } from "@/lib/listen";
import { browserKind, micHelp, type BrowserKind } from "@/lib/browser";
import { loadSettings } from "@/lib/store";

export default function SoundCheck() {
  const [step, setStep] = useState<"start" | "ears" | "mic" | "done">("start");
  const [heard, setHeard] = useState<string | null>(null);
  const [level, setLevel] = useState(0);
  const [blocked, setBlocked] = useState(false);
  const [kind, setKind] = useState<BrowserKind>("other");
  const [rec, setRec] = useState(true);
  useEffect(() => {
    setKind(browserKind(navigator.userAgent));
    setRec(canRecognise());
  }, []);
  const st = () => loadSettings();
  const ears = async () => {
    audioCtx();
    setStep("ears");
    const sig = new AbortController().signal;
    await speak("¿Me oyes bien por los auriculares?", { lang: "es", voice: "guide", flavour: st().flavour, rate: 1, signal: sig }).catch(() => {});
    await speak("Hiya! Can you hear me?", { lang: "en", voice: "local", flavour: st().flavour, rate: 1, signal: sig }).catch(() => {});
  };
  const mic = async () => {
    setStep("mic");
    setHeard(null);
    audioSession("play-and-record");
    try {
      const h = await listen({ ms: 6000, signal: new AbortController().signal });
      setLevel(Math.max(...h.levels, 0));
      setHeard(h.text || "");
      setStep("done");
    } catch (e) {
      if ((e as Error).name === "NotAllowedError") setBlocked(true);
    } finally {
      releaseMic();
      audioSession("playback");
    }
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
        <p className="note">Ahora el móvil te pedirá el micrófono. Tu voz se comprueba en el teléfono y no se envía a ningún sitio. Cuando aparezca el aviso, di: «Hello, London».</p>
        <button className="btn" onClick={() => void mic()}>
          🎙️ Probar el micrófono
        </button>
        {step === "mic" && <p className="note">Te escucho…</p>}
        {blocked && (
          <div className="flag">
            <strong>El micrófono está bloqueado.</strong>
            <ol>
              {micHelp(kind).map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ol>
          </div>
        )}
        {step === "done" && (
          <p className="flag">
            {level < 0.02 ? "No te oí: acerca el micrófono o habla un poco más fuerte." : !rec ? "Te oigo, pero este navegador no reconoce las palabras. Para la nota completa, usa Chrome o Safari." : heard ? `¡Te oigo! Entendí: «${heard}».` : "Te oigo, pero no entendí las palabras. Prueba en un sitio más tranquilo."}
          </p>
        )}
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
