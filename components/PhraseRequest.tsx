"use client";
/** "Which phrase do you want to learn?": one line to the course's author. No name, no contact, nothing else sent. */
import { useState } from "react";

export default function PhraseRequest() {
  const [text, setText] = useState("");
  const [context, setContext] = useState("");
  const [msg, setMsg] = useState("");
  const send = async () => {
    const r = await fetch("/api/requests", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text, context }) });
    const j = (await r.json().catch(() => ({}))) as { error?: string };
    if (j.error) return setMsg(j.error);
    setText("");
    setContext("");
    setMsg("¡Gracias! La tendremos en cuenta para las próximas lecciones.");
  };
  return (
    <section className="card">
      <h3>¿Qué frase quieres aprender?</h3>
      <p className="note">Dinos una frase que necesitas en Londres (en español o en inglés). Solo se envía la frase: ni tu nombre ni nada más.</p>
      <input type="text" value={text} maxLength={200} onChange={(e) => setText(e.target.value)} placeholder="Ej.: cómo pido que me cambien un producto" />
      <input type="text" value={context} maxLength={200} onChange={(e) => setContext(e.target.value)} placeholder="¿Dónde la usarías? (opcional)" />
      <div className="row">
        <button className="btn" disabled={text.trim().length < 3} onClick={() => void send()}>
          Enviar
        </button>
      </div>
      {msg && <p className="note">{msg}</p>}
    </section>
  );
}
