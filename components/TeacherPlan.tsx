"use client";
/** A lesson plan (26 Dec, #37). The exam wording box is the teacher's own, kept on this device only. */
import { useEffect, useState } from "react";
import type { Lesson } from "@/content/classroom";
import { planFor } from "@/lib/teach";

export default function TeacherPlan({ l }: { l: Lesson }) {
  const ui = l.lang === "es" ? "en" : "es";
  const en = ui === "en";
  const p = planFor(l);
  const key = `loopdeck.teach.words.${l.id}`;
  const [words, setWords] = useState("");
  useEffect(() => {
    try {
      setWords(localStorage.getItem(key) ?? "");
    } catch {
      /* none */
    }
  }, [key]);
  const save = (v: string) => {
    setWords(v);
    try {
      localStorage.setItem(key, v);
    } catch {
      /* private mode */
    }
  };
  return (
    <article className="printsheet lplan" lang={ui}>
      <p className="noprint rvq-actions">
        <a className="btn ghost" href={`/board/${l.id}`}>
          🖥️ {en ? "Open board mode" : "Abrir modo pizarra"}
        </a>
        <a className="btn ghost" href={`/print/${l.id}`}>
          🖨️ {en ? "Printable sheet" : "Ficha para imprimir"}
        </a>
        <button type="button" className="btn ghost" onClick={() => window.print()}>
          🖨️ {en ? "Print this plan" : "Imprimir este plan"}
        </button>
      </p>
      <h1>
        {en ? "Lesson plan" : "Plan de clase"}: {l.title}
      </h1>
      <p>
        <b>{en ? "Level" : "Nivel"}:</b> {l.level} · <b>{en ? "Time" : "Tiempo"}:</b> {p.total} min
      </p>
      <p>
        <b>{en ? "Objective" : "Objetivo"}:</b> {p.objective}
      </p>
      <table className="lplan-t">
        <tbody>
          {p.steps.map((s, k) => (
            <tr key={k}>
              <td>{s.min ? `${s.min}′` : "—"}</td>
              <th>{s.title}</th>
              <td>{s.what}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <label className="lplan-words">
        <b>{en ? "Your exam or scheme wording (your own words; kept on this device only)" : "La redacción de tu examen o programa (con tus palabras; solo en este dispositivo)"}</b>
        <textarea rows={3} value={words} onChange={(e) => save(e.target.value)} />
      </label>
      {words && <p className="print-only">{words}</p>}
    </article>
  );
}
