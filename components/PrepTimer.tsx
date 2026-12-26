"use client";
import "@/styles/feat-cw.css";
/**
 * Prep countdown for the projector (19 Dec). The teacher picks the minutes and writes, in their own words, what pupils
 * may and may not write on their cards; both show big on the board. The note stays on this device only. No exam
 * board rules are built in: the teacher's words are the rules.
 */
import { useEffect, useRef, useState } from "react";
import { chime } from "@/lib/audio";

const NOTE_KEY = "loopdeck.prepnote";
const T = {
  en: { h: "⏱️ Prep countdown", mins: "Minutes", start: "▶ Start", pause: "⏸ Pause", reset: "↺ Reset", full: "⛶ Full screen", note: "Your notes for pupils (your own words: for example, what they may and may not write on their card). Saved on this device only.", ph: "For example: Bullet points only. No full sentences. Leave your card on the desk.", over: "Time's up", oneMin: "One minute left" },
  es: { h: "⏱️ Cuenta atrás de preparación", mins: "Minutos", start: "▶ Empezar", pause: "⏸ Pausa", reset: "↺ Reiniciar", full: "⛶ Pantalla completa", note: "Tus notas para los alumnos (con tus palabras: por ejemplo, qué pueden y qué no pueden escribir en su tarjeta). Se guardan solo en este dispositivo.", ph: "Por ejemplo: Solo palabras sueltas. Nada de frases completas. Deja la tarjeta en la mesa.", over: "Se acabó el tiempo", oneMin: "Queda un minuto" },
};

export default function PrepTimer({ ui }: { ui: "en" | "es" }) {
  const t = T[ui];
  const [mins, setMins] = useState(15);
  const [left, setLeft] = useState(15 * 60);
  const [on, setOn] = useState(false);
  const [note, setNote] = useState("");
  const end = useRef(0);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    try {
      setNote(localStorage.getItem(NOTE_KEY) ?? "");
    } catch {
      /* private mode */
    }
  }, []);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => {
      const l = Math.max(0, Math.round((end.current - Date.now()) / 1000));
      setLeft(l);
      if (l === 60) chime();
      if (l === 0) {
        setOn(false);
        chime();
      }
    }, 250);
    return () => clearInterval(id);
  }, [on]);
  const start = () => {
    if (left <= 0) return;
    end.current = Date.now() + left * 1000;
    setOn(true);
  };
  const setM = (m: number) => {
    const v = Math.max(1, Math.min(60, Math.round(m) || 1));
    setMins(v);
    setOn(false);
    setLeft(v * 60);
  };
  const keep = (v: string) => {
    setNote(v);
    try {
      localStorage.setItem(NOTE_KEY, v);
    } catch {
      /* private mode */
    }
  };
  const mm = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
  return (
    <div className={`prep ${left <= 60 && left > 0 ? "last" : ""} ${left === 0 ? "over" : ""}`} ref={box} lang={ui}>
      <h1>{t.h}</h1>
      <div className="row noprint">
        <span>{t.mins}:</span>
        {[5, 10, 12, 15].map((m) => (
          <button key={m} className={`rp-chip small ${mins === m ? "on" : ""}`} onClick={() => setM(m)}>
            {m}
          </button>
        ))}
        <input type="number" min={1} max={60} value={mins} onChange={(e) => setM(Number(e.target.value))} aria-label={t.mins} style={{ width: "4.5em" }} />
      </div>
      <p className="prep-clock" aria-live="off">
        {left === 0 ? t.over : mm}
      </p>
      {left <= 60 && left > 0 && <p className="prep-warn">{t.oneMin}</p>}
      <div className="row">
        {on ? (
          <button className="btn" onClick={() => setOn(false)}>
            {t.pause}
          </button>
        ) : (
          <button className="btn" onClick={start} disabled={left === 0}>
            {t.start}
          </button>
        )}
        <button className="btn ghost" onClick={() => setM(mins)}>
          {t.reset}
        </button>
        <button className="btn ghost" onClick={() => void box.current?.requestFullscreen?.().catch(() => {})}>
          {t.full}
        </button>
      </div>
      {note.trim() && <p className="prep-note">{note}</p>}
      <label className="cw-label prep-edit">
        {t.note}
        <textarea value={note} onChange={(e) => keep(e.target.value.slice(0, 400))} placeholder={t.ph} rows={3} />
      </label>
    </div>
  );
}
