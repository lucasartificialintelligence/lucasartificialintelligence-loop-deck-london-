"use client";
/**
 * Share a result (27 Dec, growth #5): the picture from lib/share-card.ts, sent with the phone's share sheet (WhatsApp,
 * Instagram, Messages…), or saved, plus a link that opens the same challenge. Nothing about the person goes in.
 */
import { useEffect, useState } from "react";
import { drawCard, type CardInput } from "@/lib/share-card";

export default function ShareResult({ ui, course, right, mode, week, link }: { ui: "en" | "es"; course: "en" | "es"; right: number; mode: CardInput["mode"]; week: string; link: (origin: string) => string }) {
  const en = ui === "en";
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState("");
  const [msg, setMsg] = useState("");
  useEffect(() => {
    let gone = false;
    void drawCard({ ui, course, right, mode, week, site: location.host }).then((f) => {
      if (gone || !f) return;
      setFile(f);
      setUrl(URL.createObjectURL(f));
    });
    return () => {
      gone = true;
    };
  }, [ui, course, right, mode, week]);
  useEffect(() => () => (url ? URL.revokeObjectURL(url) : undefined), [url]);
  const href = typeof location !== "undefined" ? link(location.origin) : "";
  const text = en ? `I said ${right} sentences out loud in 60 seconds on Loop Deck. Can you beat it? ${href}` : `He dicho ${right} frases en voz alta en 60 segundos en Loop Deck. ¿Lo superas? ${href}`;
  const share = async () => {
    const data: ShareData = file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { text };
    if (navigator.share) {
      await navigator.share(data).catch(() => undefined);
    } else {
      await navigator.clipboard?.writeText(text).catch(() => undefined);
      setMsg(en ? "Link copied: paste it in a message." : "Enlace copiado: pégalo en un mensaje.");
    }
  };
  const copy = async () => {
    await navigator.clipboard?.writeText(href).catch(() => undefined);
    setMsg(en ? "Link copied." : "Enlace copiado.");
  };
  return (
    <div className="share-result">
      {url && <img src={url} alt={en ? `A card saying ${right} sentences in 60 seconds` : `Una tarjeta que dice ${right} frases en 60 segundos`} width={220} height={220} />}
      <div className="share-actions">
        <button className="btn" onClick={() => void share()}>
          📤 {en ? "Share my result" : "Compartir mi resultado"}
        </button>
        {url && (
          <a className="btn ghost" href={url} download="loopdeck-60-seconds.png">
            ⬇️ {en ? "Save the picture" : "Guardar la imagen"}
          </a>
        )}
        <button className="btn ghost" onClick={() => void copy()}>
          🔗 {en ? "Copy the challenge link" : "Copiar el enlace del reto"}
        </button>
        {msg && (
          <p className="note" role="status">
            {msg}
          </p>
        )}
      </div>
    </div>
  );
}
