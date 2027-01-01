"use client";
/**
 * Try one phrase now (1 Jan, #40), on the homepage: hear it, say it, get the phone's estimate. No sign-up, nothing
 * kept. Light on purpose: no lesson code loads until you start one. Honest when this phone can't score.
 */
import "@/styles/feat-jan.css";
import { useEffect, useRef, useState } from "react";
import { ding, speak } from "@/lib/audio";
import { canRecognise } from "@/lib/listen";
import { MIC_NOTE, sayCheck } from "@/lib/say-check";

const LINE = { en: ["Could I have a coffee, please?", "¿Me pone un café, por favor?"], es: ["¿Me pone un café, por favor?", "Could I have a coffee, please?"] } as const;

export default function TryOne({ learn }: { learn: "en" | "es" }) {
  const ui = learn === "en" ? "es" : "en";
  const [line, gloss] = LINE[learn];
  const [can, setCan] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState<{ n: number; heard: string } | null>(null);
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => setCan(canRecognise()), []);
  useEffect(() => () => ctl.current?.abort(), []);
  const hear = () => {
    ctl.current?.abort();
    ctl.current = new AbortController();
    void speak(line, { lang: learn, voice: "a", sex: "f", flavour: learn === "es" ? "spain" : "neutral", rate: 0.92, signal: ctl.current.signal }).catch(() => {});
  };
  const go = async () => {
    setBusy(true);
    try {
      const r = await sayCheck(line, learn, { signal: new AbortController().signal });
      const n = Math.min(r.share >= 0.7 ? 95 : 45, Math.round(r.share * 100));
      setRes({ n, heard: r.heard });
      // 1 Jan (review #11): the first success is a ding and a green flash, nothing spoken.
      if (n >= 70) ding();
    } catch {
      setRes({ n: 0, heard: "" });
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="card try-one" lang={ui}>
      <h2>{ui === "es" ? "Prueba una frase ahora" : "Try one phrase now"}</h2>
      <p className="mk-huge" lang={learn}>
        {line}
      </p>
      <p className="muted small">{gloss}</p>
      <p className="row">
        <button className="btn ghost" onClick={hear}>
          🔊 {ui === "es" ? "Óyela" : "Hear it"}
        </button>
        {can && (
          <button className="btn" onClick={() => void go()} disabled={busy}>
            🎙️ {busy ? (ui === "es" ? "Te escucho…" : "Listening…") : ui === "es" ? "Dila" : "Say it"}
          </button>
        )}
      </p>
      {can === false && <p className="small">{ui === "es" ? "Este navegador no puede puntuar la pronunciación; puedes oírla y decirla igualmente." : "This browser can't score pronunciation; you can still hear it and say it."}</p>}
      {res && (
        <p aria-live="polite" className={res.n >= 70 ? "try-ok" : ""}>
          <b>{res.n}%</b> <span className="muted small">{ui === "es" ? "· la estimación del móvil" : "· the phone's estimate"}</span>
          {res.heard && <span className="small muted"> · {ui === "es" ? "Ha oído" : "It heard"}: «{res.heard}»</span>}
        </p>
      )}
      <p className="note">{MIC_NOTE[ui]}</p>
    </section>
  );
}
