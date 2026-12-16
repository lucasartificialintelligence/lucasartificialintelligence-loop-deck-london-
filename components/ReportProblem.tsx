"use client";
/** "Reportar un problema": a sentence from the learner, sent with where it happened. Nothing else about them. */
import { useState } from "react";
import { browserKind } from "@/lib/browser";

export default function ReportProblem({ lessonId, segmentId, score }: { lessonId?: string; segmentId?: string; score?: number }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);
  const submit = async () => {
    await fetch("/api/report", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text, lessonId, segmentId, score, browser: browserKind(navigator.userAgent) }) }).catch(() => {});
    setSent(true);
  };
  if (sent) return <p className="note">Gracias, lo miramos.</p>;
  return open ? (
    <div className="card">
      <textarea rows={3} maxLength={1000} value={text} onChange={(e) => setText(e.target.value)} placeholder="¿Qué pasó? (por ejemplo: la frase de la parte 12 suena cortada)" />
      <p className="note">Se envía con la lección y la parte en la que estás, y tu tipo de navegador. Nada más.</p>
      <div className="row">
        <button className="btn" disabled={!text.trim()} onClick={() => void submit()}>
          Enviar
        </button>
        <button className="btn ghost" onClick={() => setOpen(false)}>
          Cancelar
        </button>
      </div>
    </div>
  ) : (
    <button className="btn ghost" onClick={() => setOpen(true)}>
      Reportar un problema
    </button>
  );
}
