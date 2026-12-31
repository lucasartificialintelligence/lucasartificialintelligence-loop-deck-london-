"use client";
/**
 * "Report this line" (31 Dec, the sixth set #18): a learner flags a line that looks or sounds wrong. Sends only the
 * line, what they typed and the page, to the problem reports the owner reads in the studio. Nothing about them.
 */
import { useState } from "react";

export default function ReportLine({ line, en }: { line: string; en: boolean }) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);
  if (sent) return <p className="small muted">{en ? "Thanks: reported." : "Gracias: enviado."}</p>;
  if (!open)
    return (
      <button className="linklike small muted" onClick={() => setOpen(true)}>
        ⚑ {en ? "Something wrong with this line?" : "¿Algo raro en esta frase?"}
      </button>
    );
  return (
    <div className="small">
      <label>
        {en ? "What's wrong? (no personal details)" : "¿Qué pasa? (sin datos personales)"}
        <textarea value={note} maxLength={300} rows={2} onChange={(e) => setNote(e.target.value)} />
      </label>
      <button
        className="btn small"
        disabled={!note.trim()}
        onClick={() => {
          void fetch("/api/report", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text: `[line] ${line} — ${note.trim()} (${location.pathname})` }) }).catch(() => {});
          setSent(true);
        }}
      >
        {en ? "Send" : "Enviar"}
      </button>
    </div>
  );
}
