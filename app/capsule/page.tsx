"use client";
/**
 * The time capsule: Day 1 against today. Record the same London phrase on your first day and again later; play them back
 * to back and see the scores side by side. Both recordings stay on this phone (IndexedDB) and are never uploaded.
 */
import { useEffect, useRef, useState } from "react";
import { getCapsule, putCapsule, type Capsule } from "@/lib/store";
import { canRecognise, listen } from "@/lib/listen";
import { envelopeOf, scoreAttempt } from "@/lib/score";
import type { PromptSegment } from "@/lib/types";

const PHRASE: PromptSegment = {
  id: "capsule",
  kind: "prompt",
  es: "Hola, quiero hablar inglés como un londinense. Voy a tomar un café.",
  answers: [{ text: "Hi I want to speak English like a Londoner I'm going to get a coffee" }, { text: "Hi I wanna speak English like a Londoner I'm gonna get a coffee", street: true }],
  tags: ["wanna", "gonna", "stress"],
};

export default function CapsulePage() {
  const [day1, setDay1] = useState<Capsule | null>(null);
  const [latest, setLatest] = useState<Capsule | null>(null);
  const [busy, setBusy] = useState(false);
  const ctrl = useRef<AbortController | null>(null);
  useEffect(() => {
    void getCapsule("day1").then(setDay1);
    void getCapsule("latest").then(setLatest);
  }, []);

  const take = async () => {
    setBusy(true);
    ctrl.current = new AbortController();
    try {
      const h = await listen({ ms: 12_000, signal: ctrl.current.signal, keepAudio: true });
      if (!h.blob) return;
      const env = envelopeOf(h.samples, h.rate);
      const scores = h.recognised && h.text ? scoreAttempt({ lessonId: "capsule", prompt: PHRASE, heard: h.text, ms: env.voicedMs || h.ms, pauses: env.pauses, rhythm: null }).scores : undefined;
      const c: Capsule = { at: new Date().toISOString(), blob: h.blob, scores };
      if (!day1) {
        await putCapsule("day1", c);
        setDay1(c);
      } else {
        await putCapsule("latest", c);
        setLatest(c);
      }
    } finally {
      setBusy(false);
    }
  };
  const days = day1 && latest ? Math.max(0, Math.round((new Date(latest.at).getTime() - new Date(day1.at).getTime()) / 86_400_000)) : 0;
  const row = (label: string, c: Capsule | null) =>
    c ? (
      <div className="seg">
        <div>
          <strong>{label}</strong> <small>{new Date(c.at).toLocaleDateString("es")}</small>
          {c.scores && (
            <div className="note">
              Londres {c.scores.accuracy}% · Fluidez {c.scores.flow}% · Total {c.scores.overall}%
            </div>
          )}
        </div>
        <button className="btn ghost" onClick={() => void new Audio(URL.createObjectURL(c.blob)).play()}>
          ▶
        </button>
      </div>
    ) : null;
  return (
    <>
      <h1>Mi progreso</h1>
      <p className="note">Graba esta frase hoy y vuelve en 14 o 30 días. Escucharás tu voz de antes y de ahora, una detrás de otra. Las grabaciones se quedan en tu móvil.</p>
      <section className="card">
        <p>
          <strong>{PHRASE.es}</strong>
        </p>
        <p className="note">En inglés, a tu manera: “Hi, I wanna speak English like a Londoner. I'm gonna get a coffee.”</p>
        <div className="row">
          <button className="btn" disabled={busy} onClick={() => void take()}>
            {busy ? "🎙️ Grabando…" : day1 ? "Grabar hoy" : "Grabar mi día 1"}
          </button>
        </div>
        {!canRecognise() && <p className="note">Este navegador no reconoce la voz: se guarda la grabación, sin nota.</p>}
      </section>
      {(day1 || latest) && (
        <section className="card">
          {row("Día 1", day1)}
          {row(`Hoy (día ${days})`, latest)}
          {day1?.scores && latest?.scores && (
            <p className="flag">
              Total: {day1.scores.overall}% → {latest.scores.overall}% ({latest.scores.overall - day1.scores.overall >= 0 ? "+" : ""}
              {latest.scores.overall - day1.scores.overall})
            </p>
          )}
        </section>
      )}
    </>
  );
}
