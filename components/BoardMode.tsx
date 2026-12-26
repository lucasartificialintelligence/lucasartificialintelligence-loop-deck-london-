"use client";
/**
 * Board mode (26 Dec, #35) and a live class with numbered seats (#40). A Classroom lesson full screen on the
 * whiteboard: the teacher moves it on, pupils answer on mini whiteboards, and a seat number is picked to answer.
 * Numbers only, never names; nothing is saved or sent.
 */
import { useEffect, useMemo, useState } from "react";
import { moreChecks, type Lesson } from "@/content/classroom";
import { teachFor } from "@/content/classroom-teach";
import { speak } from "@/lib/audio";

export default function BoardMode({ l }: { l: Lesson }) {
  const ui = l.lang === "es" ? "en" : "es";
  const beats = useMemo(() => teachFor(l), [l]);
  const checks = useMemo(() => [...l.checks, ...moreChecks(l)].slice(0, 10), [l]);
  const [step, setStep] = useState(0); // beats, then checks
  const [reveal, setReveal] = useState(false);
  const [seats, setSeats] = useState(30);
  const [called, setCalled] = useState<number[]>([]);
  const [seat, setSeat] = useState<number | null>(null);
  const total = beats.length + checks.length;
  const inBeats = step < beats.length;
  const beat = beats[Math.min(step, beats.length - 1)]!;
  const shown = inBeats ? beat.show : l.board.flatMap((c) => c.rows.map((r) => r.id));
  const hl = inBeats ? (beat.hl ?? []) : (checks[step - beats.length]?.hl ?? []);
  const c = !inBeats ? checks[step - beats.length] : null;
  const next = () => (setReveal(false), setStep((s) => Math.min(total - 1, s + 1)));
  const prev = () => (setReveal(false), setStep((s) => Math.max(0, s - 1)));
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") (e.preventDefault(), next());
      if (e.key === "ArrowLeft") prev();
      if (e.key === "Enter") setReveal(true);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });
  const pick = () => {
    const left = Array.from({ length: seats }, (_, i) => i + 1).filter((n) => !called.includes(n));
    const pool = left.length ? left : Array.from({ length: seats }, (_, i) => i + 1);
    const n = pool[Math.floor(Math.random() * pool.length)]!;
    setSeat(n);
    setCalled((c) => (left.length ? [...c, n] : [n]));
  };
  const read = () => void speak(inBeats ? beat.say.replace(/[«»]/g, "") : (c?.q ?? ""), { lang: inBeats ? ui : l.lang, voice: "a", sex: "f", flavour: "spain", rate: 0.9, signal: new AbortController().signal }).catch(() => {});
  return (
    <section className="boardmode">
      <header className="bm-top">
        <b>{l.title}</b>
        <span className="muted">
          {step + 1} / {total}
        </span>
        <span className="bm-seats">
          {ui === "en" ? "Seats" : "Puestos"}{" "}
          <input type="number" min={1} max={40} value={seats} onChange={(e) => (setSeats(Math.max(1, Math.min(40, Number(e.target.value) || 1))), setCalled([]))} aria-label={ui === "en" ? "Number of seats" : "Número de puestos"} />
          <button type="button" className="btn small" onClick={pick}>
            🎲 {ui === "en" ? "Pick a seat" : "Elige un puesto"}
          </button>
          {seat !== null && <span className="bm-seat">#{seat}</span>}
        </span>
      </header>
      <div className="bm-board" lang={l.lang}>
        {l.board.map((col) => (
          <div key={col.label} className="bm-col">
            <h2 lang={ui}>{col.label}</h2>
            {col.rows.map((r) => (
              <p key={r.id} className={`${shown.includes(r.id) ? "" : "bm-hidden"} ${hl.includes(r.id) ? "bm-hl" : ""}`}>
                {r.t} <small lang={ui}>{r.tr}</small>
              </p>
            ))}
          </div>
        ))}
      </div>
      <div className="bm-say">
        {inBeats ? (
          <p lang={ui}>{beat.say}</p>
        ) : (
          c && (
            <>
              <p className="bm-q" lang={l.lang}>
                {c.q}
              </p>
              <p className="bm-opts">
                {c.o.map((o, k) => (
                  <span key={k} className={reveal ? (k === c.a ? "plc-good" : "bm-dim") : ""}>
                    {String.fromCharCode(65 + k)}. {o}
                  </span>
                ))}
              </p>
              {reveal && <p lang={ui}>{c.why}</p>}
            </>
          )
        )}
      </div>
      <footer className="bm-nav">
        <button type="button" className="btn ghost" onClick={prev} disabled={step === 0}>
          ←
        </button>
        <button type="button" className="btn ghost" onClick={read}>
          🔊 {ui === "en" ? "Read it out" : "Leerlo en voz alta"}
        </button>
        {!inBeats && (
          <button type="button" className="btn ghost" onClick={() => setReveal(true)}>
            {ui === "en" ? "Show the answer" : "Ver la respuesta"}
          </button>
        )}
        <button type="button" className="btn" onClick={next} disabled={step === total - 1}>
          →
        </button>
      </footer>
      <p className="muted small">{ui === "en" ? "Keys: → next, ← back, Enter shows the answer. Seats are numbers only; nothing is saved." : "Teclas: → siguiente, ← atrás, Enter muestra la respuesta. Los puestos son solo números; no se guarda nada."}</p>
    </section>
  );
}
