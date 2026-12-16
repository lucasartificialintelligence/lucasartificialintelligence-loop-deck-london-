"use client";
/**
 * After Lesson 1 (not on the first visit): put Loop Deck on the home screen, for lock-screen play and offline. Android
 * gets the browser's own button; iPhone gets the two steps (Share → Add to Home Screen).
 */
import { useEffect, useState } from "react";

type Prompt = Event & { prompt: () => Promise<void> };

export default function InstallPrompt() {
  const [kind, setKind] = useState<"" | "android" | "ios">("");
  useEffect(() => {
    const standalone = window.matchMedia?.("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone;
    if (standalone) return;
    if ((window as unknown as { __installPrompt?: Prompt }).__installPrompt) setKind("android");
    else if (/iPhone|iPad/.test(navigator.userAgent)) setKind("ios");
  }, []);
  if (!kind) return null;
  return (
    <section className="card">
      <h3>Ponlo en tu pantalla de inicio</h3>
      <p className="note">Así se abre como una app, sigue sonando con la pantalla bloqueada y funciona sin conexión.</p>
      {kind === "android" ? (
        <button className="btn" onClick={() => void (window as unknown as { __installPrompt?: Prompt }).__installPrompt?.prompt()}>
          Instalar Loop Deck
        </button>
      ) : (
        <p>En Safari: toca Compartir (el cuadrado con la flecha) y luego «Añadir a pantalla de inicio».</p>
      )}
    </section>
  );
}
