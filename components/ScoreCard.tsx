"use client";
/**
 * The optional glance: the scores as rings, the words coloured (green crisp, amber nearly, red missed), "Hear me" next to
 * "Hear London", the habits spotted, a share card, and the raw numbers for anyone who wants them.
 */
import { useState } from "react";
import type { Attempt } from "@/lib/types";

const RING = (label: string, v: number | null) => (
  <div className="ring" key={label}>
    <svg viewBox="0 0 36 36" aria-hidden>
      <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--line)" strokeWidth="3.4" />
      {v !== null && <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--acc)" strokeWidth="3.4" strokeDasharray={`${v} ${100 - v}`} strokeDashoffset="25" strokeLinecap="round" />}
    </svg>
    <b>{v === null ? "–" : `${v}%`}</b>
    <span>{label}</span>
  </div>
);

export default function ScoreCard({ a, lessonTitle }: { a: Attempt & { take?: string | null; model?: string | null }; lessonTitle: string }) {
  const [raw, setRaw] = useState(false);
  const share = async () => {
    const c = document.createElement("canvas");
    c.width = 1080;
    c.height = 1350;
    const g = c.getContext("2d")!;
    g.fillStyle = "#14112b";
    g.fillRect(0, 0, 1080, 1350);
    g.fillStyle = "#b9a7ff";
    g.font = "700 44px system-ui";
    g.fillText("LOOP DECK · LONDON ENGLISH", 80, 140);
    g.fillStyle = "#ffffff";
    g.font = "800 64px system-ui";
    wrap(g, `“${a.target}”`, 80, 280, 920, 76);
    g.font = "900 260px system-ui";
    g.fillStyle = "#8d7bff";
    g.fillText(`${a.scores.overall}%`, 80, 820);
    g.font = "600 44px system-ui";
    g.fillStyle = "#e9e6ff";
    g.fillText(`London match · Flow ${a.scores.flow}%${a.scores.rhythm !== null ? ` · Rhythm ${a.scores.rhythm}%` : ""}`, 80, 910);
    if (a.street) g.fillText("🏅 London Flow Bonus", 80, 990);
    g.fillStyle = "#9d97c7";
    g.font = "500 36px system-ui";
    g.fillText(lessonTitle, 80, 1240);
    const blob: Blob = await new Promise((r) => c.toBlob((b) => r(b!), "image/png"));
    const file = new File([blob], "loop-deck-score.png", { type: "image/png" });
    if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], text: "Mi acento de Londres en Loop Deck" }).catch(() => {});
    else {
      const u = URL.createObjectURL(blob);
      const l = document.createElement("a");
      l.href = u;
      l.download = "loop-deck-score.png";
      l.click();
    }
  };
  return (
    <section className="card score">
      <div className="rings">
        {RING("Londres", a.scores.accuracy)}
        {RING("Completo", a.scores.completeness)}
        {RING("Fluidez", a.scores.flow)}
        {RING("Ritmo", a.scores.rhythm)}
      </div>
      <p className="words">
        {a.words.map((w, k) => (
          <span key={k} className={w.status}>
            {w.word}{" "}
          </span>
        ))}
        {a.street && <em className="bonus">🏅 London Flow Bonus</em>}
      </p>
      <p className="note">Oí: “{a.heard}”</p>
      {a.flags.map((f) => (
        <p key={f.tag} className="flag">
          {f.note}
        </p>
      ))}
      <div className="row">
        {a.take && (
          <button className="btn ghost" onClick={() => void new Audio(a.take!).play()}>
            ▶ Mi versión
          </button>
        )}
        {a.model && (
          <button className="btn ghost" onClick={() => void new Audio(a.model!).play()}>
            ▶ Londres
          </button>
        )}
        {a.scores.overall >= 85 && (
          <button className="btn" onClick={() => void share()}>
            Compartir mi nota
          </button>
        )}
        <button className="btn ghost" onClick={() => setRaw(!raw)}>
          {raw ? "Ocultar datos" : "Ver datos"}
        </button>
      </div>
      {a.scores.rhythm === null && <p className="note">Ritmo: se mide cuando la lección tiene la grabación del modelo.</p>}
      <p className="note">Nota calculada en tu móvil a partir de las palabras, la fluidez y el ritmo. No es un análisis de fonemas.</p>
      {raw && <pre>{JSON.stringify({ ...a, take: undefined, model: undefined }, null, 2)}</pre>}
    </section>
  );
}

function wrap(g: CanvasRenderingContext2D, text: string, x: number, y: number, w: number, lh: number) {
  let lineText = "";
  for (const word of text.split(" ")) {
    const t = lineText ? `${lineText} ${word}` : word;
    if (g.measureText(t).width > w && lineText) {
      g.fillText(lineText, x, y);
      y += lh;
      lineText = word;
    } else lineText = t;
  }
  g.fillText(lineText, x, y);
}
