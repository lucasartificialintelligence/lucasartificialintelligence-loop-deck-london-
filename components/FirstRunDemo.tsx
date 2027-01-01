"use client";
/**
 * The 20-second first look (1 Jan, #39): before any question, how a Loop Deck turn goes. Three steps, about seven
 * seconds each, or tap through. Once per device; «Skip» any time. No sound plays unless you tap 🔊.
 */
import { useEffect, useState } from "react";
import { speak } from "@/lib/audio";

const KEY = "loopdeck.demoSeen";
const STEPS = {
  es: [
    ["🔊", "1 · Lo oyes", "Una voz te dice la frase, o te pide que la digas.", "Could I have a coffee, please?"],
    ["🎙️", "2 · Lo dices en voz alta", "Sin escribir y sin elegir opciones: hablas tú.", ""],
    ["🔔", "3 · Ding, y a por la siguiente", "Si sale bien, un ding. Si no, te dice qué ha oído el móvil y qué probar.", ""],
  ],
  en: [
    ["🔊", "1 · You hear it", "A voice says the line, or asks you to say it.", "¿Me pone un café, por favor?"],
    ["🎙️", "2 · You say it out loud", "No writing, no multiple choice: you speak.", ""],
    ["🔔", "3 · Ding, and on to the next", "Right: a ding. Not yet: what the phone heard, and what to try.", ""],
  ],
} as const;

export default function FirstRunDemo({ ui, learn }: { ui: "en" | "es"; learn: "en" | "es" }) {
  const [show, setShow] = useState(false);
  const [i, setI] = useState(0);
  useEffect(() => {
    try {
      setShow(!localStorage.getItem(KEY) && !localStorage.getItem("loopdeck.profile"));
    } catch {
      /* private mode: skip the demo */
    }
  }, []);
  useEffect(() => {
    if (!show || i >= 2) return;
    const t = setTimeout(() => setI((x) => x + 1), 7000);
    return () => clearTimeout(t);
  }, [show, i]);
  const close = () => {
    setShow(false);
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      /* not kept */
    }
  };
  if (!show) return null;
  const [icon, title, line, say] = STEPS[ui][i]!;
  return (
    <section className="card first-run" aria-live="polite" lang={ui}>
      <p className="small muted">{ui === "es" ? "Así funciona (20 segundos)" : "How it works (20 seconds)"}</p>
      <p className="mk-huge" aria-hidden="true">
        {icon}
      </p>
      <h2>{title}</h2>
      <p>{line}</p>
      {say && (
        <p>
          <b lang={learn}>{say}</b>{" "}
          <button className="linklike" aria-label={`${ui === "es" ? "Oír" : "Hear"}: ${say}`} onClick={() => void speak(say, { lang: learn, voice: "a", sex: "f", flavour: learn === "es" ? "spain" : "neutral", rate: 0.92, signal: new AbortController().signal }).catch(() => {})}>
            🔊
          </button>
        </p>
      )}
      <p className="row">
        {i < 2 ? (
          <button className="btn small" onClick={() => setI(i + 1)}>
            {ui === "es" ? "Siguiente →" : "Next →"}
          </button>
        ) : (
          <button className="btn small" onClick={close}>
            {ui === "es" ? "Entendido, empiezo" : "Got it, let's start"}
          </button>
        )}
        <button className="linklike small" onClick={close}>
          {ui === "es" ? "Saltar" : "Skip"}
        </button>
      </p>
    </section>
  );
}
