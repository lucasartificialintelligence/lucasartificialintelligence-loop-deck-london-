"use client";
/**
 * The end-of-term pilot summary (27 Dec): class-level numbers the teacher fills in, kept on this device and printed
 * (or saved as a PDF) to send back. No names, no seat-by-seat results: only totals and the teacher's own words,
 * quoted only if they tick the box.
 */
import { useEffect, useState } from "react";

const KEY = "loopdeck.pilot-summary";
type S = { classes: string; seats: string; weeks: string; lessons: string; minutes: string; spoke: string; more: string; easy: string; quote: string; ok: boolean };
const EMPTY: S = { classes: "", seats: "", weeks: "", lessons: "", minutes: "", spoke: "", more: "", easy: "", quote: "", ok: false };

export default function PilotSummary({ ui }: { ui: "en" | "es" }) {
  const en = ui === "en";
  const [s, setS] = useState<S>(EMPTY);
  useEffect(() => {
    try {
      const x = JSON.parse(localStorage.getItem(KEY) || "null") as Partial<S> | null;
      if (x && typeof x === "object") setS({ ...EMPTY, ...x });
    } catch {
      /* nothing saved */
    }
  }, []);
  const put = (n: S) => {
    setS(n);
    try {
      localStorage.setItem(KEY, JSON.stringify(n));
    } catch {
      /* private mode */
    }
  };
  const num = (k: keyof S, label: string, max: number) => (
    <label className="pilot-field">
      <span>{label}</span>
      <input inputMode="numeric" value={String(s[k])} onChange={(e) => put({ ...s, [k]: e.target.value.replace(/\D/g, "").slice(0, String(max).length) })} />
    </label>
  );
  const rate = (k: "more" | "easy", label: string) => (
    <fieldset className="pilot-rate">
      <legend>{label}</legend>
      {["1", "2", "3", "4", "5"].map((n) => (
        <label key={n}>
          <input type="radio" name={k} checked={s[k] === n} onChange={() => put({ ...s, [k]: n })} /> {n}
        </label>
      ))}
    </fieldset>
  );
  return (
    <section className="card pilot-summary printsheet">
      <h2>{en ? "📋 End-of-term summary" : "📋 Resumen de final de trimestre"}</h2>
      <p className="note">{en ? "Class totals only: no names, no seat-by-seat results. It stays on this device until you print it or save it as a PDF." : "Solo totales de clase: sin nombres ni resultados por alumno. Se queda en este dispositivo hasta que lo imprimas o lo guardes en PDF."}</p>
      <div className="pilot-grid">
        {num("classes", en ? "Classes that used it" : "Grupos que lo usaron", 99)}
        {num("seats", en ? "Seat codes in use" : "Códigos de alumno en uso", 9999)}
        {num("weeks", en ? "Weeks" : "Semanas", 99)}
        {num("lessons", en ? "Lessons taught with it" : "Clases dadas con él", 999)}
        {num("minutes", en ? "Minutes of speaking per lesson (your estimate)" : "Minutos hablando por clase (tu estimación)", 99)}
        {num("spoke", en ? "% of pupils who spoke aloud in most lessons (estimate)" : "% de alumnos que hablaron en voz alta en casi todas las clases (estimación)", 100)}
      </div>
      {rate("more", en ? "Pupils spoke more than usual (1 = no, 5 = much more)" : "Los alumnos hablaron más que de costumbre (1 = no, 5 = mucho más)")}
      {rate("easy", en ? "Easy to run in class (1 = hard, 5 = very easy)" : "Fácil de usar en clase (1 = difícil, 5 = muy fácil)")}
      <label className="pilot-field wide">
        <span>{en ? "In your own words (no pupil names)" : "Con tus palabras (sin nombres de alumnos)"}</span>
        <textarea rows={3} maxLength={400} value={s.quote} onChange={(e) => put({ ...s, quote: e.target.value })} />
      </label>
      <label className="check">
        <input type="checkbox" checked={s.ok} onChange={(e) => put({ ...s, ok: e.target.checked })} /> {en ? "Loop Deck may quote these words and numbers, without my name or my school's unless I agree separately." : "Loop Deck puede citar estas palabras y cifras, sin mi nombre ni el del colegio salvo que lo acepte aparte."}
      </label>
      <div className="row no-print">
        <button className="btn" onClick={() => window.print()}>
          🖨️ {en ? "Print or save as PDF" : "Imprimir o guardar en PDF"}
        </button>
        <button className="btn ghost" onClick={() => put(EMPTY)}>
          {en ? "Clear" : "Borrar"}
        </button>
      </div>
    </section>
  );
}
