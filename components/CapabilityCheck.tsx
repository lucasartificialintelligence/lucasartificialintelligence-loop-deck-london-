"use client";
/**
 * What this phone can do, in one glance (1 Jan, review #1): can it speak the lessons, can it score what you say, and
 * will the microphone open. Honest when scoring isn't available: you can still practise out loud.
 */
import { useEffect, useState } from "react";
import { canRecognise, primeMic } from "@/lib/listen";

type State = { voice: boolean; recog: boolean; mic: "untested" | "ok" | "blocked" };
export function capabilitySummary(s: State, ui: "en" | "es"): string {
  if (!s.voice) return ui === "en" ? "This browser can't play the voices. Try Chrome or Safari." : "Este navegador no puede poner las voces. Prueba Chrome o Safari.";
  if (!s.recog) return ui === "en" ? "Your phone can't score pronunciation here. You can still practise speaking, but scoring is off, and you'll mark yourself." : "Tu móvil no puede puntuar la pronunciación aquí. Puedes practicar en voz alta, pero sin puntuación: te corregirás tú.";
  if (s.mic === "blocked") return ui === "en" ? "The microphone is blocked. Allow it in the browser's site settings to be scored." : "El micrófono está bloqueado. Permítelo en los ajustes del sitio para recibir puntuación.";
  return ui === "en" ? "All set: the phone speaks, listens and gives you an estimate." : "Todo listo: el móvil habla, escucha y te da una estimación.";
}

export default function CapabilityCheck({ ui, learn }: { ui: "en" | "es"; learn: "en" | "es" }) {
  const [s, setS] = useState<State | null>(null);
  useEffect(() => {
    const voice = typeof speechSynthesis !== "undefined";
    setS({ voice, recog: canRecognise(), mic: "untested" });
  }, [learn]);
  if (!s) return null;
  const mark = (ok: boolean | null) => (ok === null ? "…" : ok ? "✅" : "⚠️");
  const testMic = async () => {
    // Through the shared helper (it asks, then lets go), then the browser's own answer where it gives one.
    await primeMic();
    try {
      const p = await navigator.permissions?.query({ name: "microphone" as PermissionName });
      setS({ ...s, mic: p?.state === "denied" ? "blocked" : "ok" });
    } catch {
      setS({ ...s, mic: "ok" });
    }
  };
  return (
    <div className="card capability" aria-live="polite">
      <p className="row">
        <span>{mark(s.voice)} {ui === "en" ? "Voices" : "Voces"}</span>
        <span>{mark(s.recog)} {ui === "en" ? "Scoring" : "Puntuación"}</span>
        <span>
          {mark(s.mic === "untested" ? null : s.mic === "ok")} {ui === "en" ? "Microphone" : "Micrófono"}{" "}
          {s.mic === "untested" && (
            <button className="linklike small" onClick={() => void testMic()}>
              {ui === "en" ? "Test" : "Probar"}
            </button>
          )}
        </span>
      </p>
      <p className="small">{capabilitySummary(s, ui)}</p>
    </div>
  );
}
