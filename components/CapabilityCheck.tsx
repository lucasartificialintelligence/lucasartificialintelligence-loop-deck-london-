"use client";
/**
 * What this phone can do, in one glance (1 Jan, reviews #1–2, #6–7): voices for the language, scoring, the
 * microphone, and whether you're online. One plain state: Ready, Mic blocked, Recognition unavailable, No voice found,
 * or Scoring off — self-mark only. Then where you are now (quiet or noisy), which sets the lesson cues.
 * Recognition varies by browser, device and noise: said plainly, once.
 */
import "@/styles/feat-jan.css";
import { useEffect, useState } from "react";
import { canRecognise, primeMic } from "@/lib/listen";
import { loadSettings, saveSettings } from "@/lib/store";

export type Cap = { voice: boolean; langVoice: boolean | null; recog: boolean; mic: "untested" | "ok" | "blocked"; online: boolean };
export type CapState = "ready" | "mic-blocked" | "recog-off" | "no-voice" | "self-mark";

export function capState(s: Cap): CapState {
  if (!s.voice || s.langVoice === false) return "no-voice";
  if (s.mic === "blocked") return "mic-blocked";
  if (!s.recog) return s.online ? "self-mark" : "recog-off";
  return "ready";
}
export const CAP_LABEL: Record<CapState, { en: string; es: string }> = {
  ready: { en: "Ready", es: "Listo" },
  "mic-blocked": { en: "Mic blocked", es: "Micrófono bloqueado" },
  "recog-off": { en: "Recognition unavailable", es: "Reconocimiento no disponible" },
  "no-voice": { en: "No voice found", es: "No hay voz" },
  "self-mark": { en: "Scoring off — self-mark only", es: "Sin puntuación: te corriges tú" },
};
export function capabilitySummary(s: Pick<Cap, "voice" | "recog" | "mic"> & Partial<Cap>, ui: "en" | "es"): string {
  const full: Cap = { langVoice: null, online: true, ...s };
  const st = capState(full);
  const M: Record<CapState, { en: string; es: string }> = {
    "no-voice": { en: "This browser has no voice for this language. Try Chrome or Safari, or add a voice in the phone's settings.", es: "Este navegador no tiene voz para este idioma. Prueba Chrome o Safari, o añade una voz en los ajustes del móvil." },
    "mic-blocked": { en: "The microphone is blocked. Allow it in the browser's site settings to be scored.", es: "El micrófono está bloqueado. Permítelo en los ajustes del sitio para recibir puntuación." },
    "recog-off": { en: "You're offline, and this phone needs a connection to score. Lessons still play; you'll mark yourself.", es: "Estás sin conexión y este móvil la necesita para puntuar. Las lecciones suenan igual; te corregirás tú." },
    "self-mark": { en: "Your phone can't score pronunciation here. You can still practise speaking, but scoring is off, and you'll mark yourself.", es: "Tu móvil no puede puntuar la pronunciación aquí. Puedes practicar en voz alta, pero sin puntuación: te corregirás tú." },
    ready: { en: "All set: the phone speaks, listens and gives you an estimate.", es: "Todo listo: el móvil habla, escucha y te da una estimación." },
  };
  return M[st][ui];
}

export default function CapabilityCheck({ ui, learn }: { ui: "en" | "es"; learn: "en" | "es" }) {
  const [s, setS] = useState<Cap | null>(null);
  const [where, setWhere] = useState<"quiet" | "noisy" | null>(null);
  useEffect(() => {
    const voice = typeof speechSynthesis !== "undefined";
    const check = () => {
      const vs = voice ? speechSynthesis.getVoices() : [];
      setS((x) => ({ voice, langVoice: vs.length ? vs.some((v) => v.lang.toLowerCase().startsWith(learn)) : null, recog: canRecognise(), mic: x?.mic ?? "untested", online: navigator.onLine }));
    };
    check();
    if (voice) speechSynthesis.addEventListener("voiceschanged", check);
    addEventListener("online", check);
    addEventListener("offline", check);
    setWhere(loadSettings().noisy ? "noisy" : null);
    return () => {
      if (voice) speechSynthesis.removeEventListener("voiceschanged", check);
      removeEventListener("online", check);
      removeEventListener("offline", check);
    };
  }, [learn]);
  if (!s) return null;
  const mark = (ok: boolean | null) => (ok === null ? "…" : ok ? "✅" : "⚠️");
  const testMic = async () => {
    await primeMic();
    try {
      const p = await navigator.permissions?.query({ name: "microphone" as PermissionName });
      setS({ ...s, mic: p?.state === "denied" ? "blocked" : "ok" });
    } catch {
      setS({ ...s, mic: "ok" });
    }
  };
  const pick = (w: "quiet" | "noisy") => {
    setWhere(w);
    const st = loadSettings();
    saveSettings(w === "noisy" ? { ...st, noisy: true, speed: 0.85, pause: "long", voiceVol: 1 } : { ...st, noisy: false, speed: 1, pause: "normal" });
  };
  const st = capState(s);
  return (
    <div className="card capability" aria-live="polite">
      <p>
        <b className={`cap-state cap-${st}`}>{CAP_LABEL[st][ui]}</b>
      </p>
      <p className="row">
        <span>{mark(s.voice && s.langVoice !== false)} {ui === "en" ? "Voices" : "Voces"}</span>
        <span>{mark(s.recog)} {ui === "en" ? "Scoring" : "Puntuación"}</span>
        <span>
          {mark(s.mic === "untested" ? null : s.mic === "ok")} {ui === "en" ? "Microphone" : "Micrófono"}{" "}
          {s.mic === "untested" && (
            <button className="linklike small" onClick={() => void testMic()}>
              {ui === "en" ? "Test" : "Probar"}
            </button>
          )}
        </span>
        <span>{mark(s.online)} {ui === "en" ? (s.online ? "Online" : "Offline") : s.online ? "Con conexión" : "Sin conexión"}</span>
      </p>
      <p className="small">{capabilitySummary(s, ui)}</p>
      <p className="row small">
        {ui === "en" ? "Where are you now?" : "¿Dónde estás ahora?"}{" "}
        <button className={`rp-chip small ${where === "quiet" ? "on" : ""}`} onClick={() => pick("quiet")}>
          🏠 {ui === "en" ? "Somewhere quiet" : "En un sitio tranquilo"}
        </button>
        <button className={`rp-chip small ${where === "noisy" ? "on" : ""}`} onClick={() => pick("noisy")}>
          🚆 {ui === "en" ? "Noisy commute" : "Trayecto con ruido"}
        </button>
      </p>
      <p className="small muted">{ui === "en" ? "Speech recognition varies by browser, device and noise: scores are the phone's estimate, not a test. Best supported: Chrome or Edge. Safari works with more limits; where scoring is off, you self-mark instead." : "El reconocimiento de voz cambia según el navegador, el móvil y el ruido: la nota es una estimación del móvil, no un examen. Funciona mejor en Chrome o Edge. Safari funciona con más límites; donde no hay puntuación, te corriges tú."} <a href="/sound-check">{ui === "en" ? "Full sound check →" : "Prueba de sonido completa →"}</a></p>
    </div>
  );
}
