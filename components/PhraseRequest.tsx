"use client";
/** "Which phrase do you want to learn?": one line to the course's author. No name, no contact, nothing else sent. */
import { useState } from "react";

export default function PhraseRequest({ ui = "es" }: { ui?: "en" | "es" }) {
  const en = ui === "en";
  const [text, setText] = useState("");
  const [context, setContext] = useState("");
  const [msg, setMsg] = useState("");
  const send = async () => {
    const r = await fetch("/api/requests", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text, context, ui }) });
    const j = (await r.json().catch(() => ({}))) as { error?: string };
    if (j.error) return setMsg(j.error);
    setText("");
    setContext("");
    setMsg(
      en
        ? "Thank you! We'll consider it for the next lessons. New phrases appear under Recently added."
        : "¡Gracias! La tendremos en cuenta para las próximas lecciones. Las frases nuevas salen en Añadido hace poco.",
    );
  };
  return (
    <section className="card">
      <h3>{en ? "Which phrase do you want to learn?" : "¿Qué frase quieres aprender?"}</h3>
      <p className="note">
        {en
          ? "Tell us a phrase you need in Spain (in English or Spanish). Only the phrase is sent: not your name, nothing else."
          : "Dinos una frase que necesitas en Londres (en español o en inglés). Solo se envía la frase: ni tu nombre ni nada más."}
      </p>
      <input
        type="text"
        value={text}
        maxLength={200}
        onChange={(e) => setText(e.target.value)}
        placeholder={en ? "E.g. how to ask to swap something in a shop" : "Ej.: cómo pido que me cambien un producto"}
      />
      <input type="text" value={context} maxLength={200} onChange={(e) => setContext(e.target.value)} placeholder={en ? "Where would you use it? (optional)" : "¿Dónde la usarías? (opcional)"} />
      <div className="row">
        <button className="btn" disabled={text.trim().length < 3} onClick={() => void send()}>
          {en ? "Send" : "Enviar"}
        </button>
      </div>
      {msg && <p className="note">{msg}</p>}
    </section>
  );
}
