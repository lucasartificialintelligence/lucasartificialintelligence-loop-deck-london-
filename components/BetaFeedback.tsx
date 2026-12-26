"use client";
/**
 * The beta feedback form (26 Dec, #50). OFF until the owner starts the beta (NEXT_PUBLIC_BETA=on). Testers are adults
 * (accounts are 18+). It sends only what they type, with which course and what they were doing: no name, no email.
 */
import { useState } from "react";

export const betaOn = (v = process.env.NEXT_PUBLIC_BETA) => v === "on";

export default function BetaFeedback({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const en = ui === "en";
  const [what, setWhat] = useState("");
  const [score, setScore] = useState(0);
  const [text, setText] = useState("");
  const [sent, setSent] = useState<"" | "sending" | "ok" | "fail">("");
  if (!betaOn())
    return (
      <section className="rvq">
        <h1>💬 {en ? "Feedback" : "Opiniones"}</h1>
        <p className="muted">{en ? "The beta hasn't started yet." : "La beta aún no ha empezado."}</p>
      </section>
    );
  const send = async () => {
    setSent("sending");
    const body = `[beta ${course}] ${what || "-"} · ${score || "-"}/5 · ${text}`.slice(0, 1000);
    const r = await fetch("/api/report", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text: body, lessonId: "beta" }) }).catch(() => null);
    setSent(r?.ok ? "ok" : "fail");
  };
  const ACTS = en ? ["Lessons", "Classroom", "Films", "Stories", "Speaking", "Review", "Teacher tools", "Something else"] : ["Lecciones", "Clase", "Cortos", "Historias", "Hablar", "Repaso", "Herramientas para profes", "Otra cosa"];
  return (
    <section className="rvq">
      <h1>💬 {en ? "Tell us how it went" : "Cuéntanos qué tal"}</h1>
      <p>{en ? "Thank you for testing Loop Deck. Please don't write names or contact details here." : "Gracias por probar Loop Deck. Por favor, no escribas nombres ni datos de contacto aquí."}</p>
      {sent === "ok" ? (
        <p className="own-ok">{en ? "Thank you! Got it." : "¡Gracias! Recibido."}</p>
      ) : (
        <div className="rvq-card">
          <label className="lplan-words">
            <b>{en ? "What were you doing?" : "¿Qué estabas haciendo?"}</b>
            <select value={what} onChange={(e) => setWhat(e.target.value)}>
              <option value="">—</option>
              {ACTS.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </label>
          <p role="group" aria-label={en ? "How did it go?" : "¿Qué tal fue?"} className="rvq-actions">
            <b>{en ? "How did it go?" : "¿Qué tal fue?"}</b>
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" className={`btn ghost small ${score === n ? "on" : ""}`} aria-pressed={score === n} onClick={() => setScore(n)}>
                {"★".repeat(n)}
              </button>
            ))}
          </p>
          <label className="lplan-words">
            <b>{en ? "What should we change or fix?" : "¿Qué deberíamos cambiar o arreglar?"}</b>
            <textarea rows={5} maxLength={900} value={text} onChange={(e) => setText(e.target.value)} />
          </label>
          <p className="rvq-actions">
            <button type="button" className="btn" disabled={!text.trim() || sent === "sending"} onClick={send}>
              {sent === "sending" ? "…" : en ? "Send" : "Enviar"}
            </button>
            {sent === "fail" && <span className="muted">{en ? "Couldn't send: try again." : "No se ha podido enviar: inténtalo otra vez."}</span>}
          </p>
        </div>
      )}
    </section>
  );
}
