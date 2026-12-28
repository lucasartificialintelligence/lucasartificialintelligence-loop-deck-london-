"use client";
/**
 * The optional glance: the scores as rings, the words coloured (green crisp, amber nearly, red missed), "Hear me" next to
 * "Hear London", the habits spotted, a share card, and the raw numbers for anyone who wants them.
 */
import { goodEnough } from "@/lib/good-enough";
import "@/styles/feat-cold.css";
import { useState } from "react";
import type { Attempt } from "@/lib/types";
import { MISS_ES, whyMissed } from "@/lib/smart-coach";
import { articulationTip } from "@/lib/growth";
import { dtwAlign } from "@/lib/pitch";
import { makeClip, wrap, type ClipPart } from "@/lib/clip";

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

export default function ScoreCard({ a, lessonTitle, onStar, starred }: { a: Attempt & { take?: string | null; model?: string | null }; lessonTitle: string; onStar?: () => void; starred?: boolean }) {
  const [raw, setRaw] = useState(false);
  const [clip, setClip] = useState<"" | "busy">("");
  /** A short vertical video (Phase 2): the London model then the learner's take, with a moving waveform. */
  const clipIt = async () => {
    setClip("busy");
    try {
      const parts: ClipPart[] = [];
      if (a.model) parts.push({ label: "Londres", src: a.model });
      parts.push({ label: "Yo", src: a.take!, color: "#fbbf24" });
      await makeClip({ parts, quote: a.target, big: `${a.scores.overall}%`, file: "loop-deck-london", text: "Londres vs yo · Loop Deck" });
    } finally {
      setClip("");
    }
  };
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
      <p className="note est-note">Es la estimación del móvil, no una nota.</p>
      <p className="words">
        {a.words.map((w, k) => (
          // A mark as well as a colour, for colour-blind learners: ✓ said, ~ nearly, × missed.
          <span key={k} className={w.status} title={w.status === "ok" ? "bien" : w.status === "near" ? "casi" : "no se oyó"}>
            {w.word}
            <sup aria-hidden="true">{w.status === "ok" ? "✓" : w.status === "near" ? "~" : "×"}</sup>{" "}
          </span>
        ))}
        {a.street && <em className="bonus">🏅 London Flow Bonus</em>}
      </p>
      <p className="note">
        Oí: “{a.heard}”{a.confidence !== undefined && a.confidence < 0.5 ? " (el móvil no estaba muy seguro: puede que dijeras otra cosa)" : ""}
      </p>
      <Deductions a={a} />
      {goodEnough(a.scores.overall, "es") && <p className="good-enough">{goodEnough(a.scores.overall, "es")}</p>}
      {onStar && (
        <button className="btn ghost" onClick={onStar} disabled={starred}>
          {starred ? "★ Guardada para repasar" : "☆ Guardar para repasar"}
        </button>
      )}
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
        {/* Share without your own voice: just the London model and your score. */}
        {a.scores.overall >= 85 && a.model && (
          <button className="btn ghost" disabled={clip === "busy"} onClick={() => void makeClip({ parts: [{ label: "Londres", src: a.model! }], quote: a.target, big: `${a.scores.overall}%`, file: "loop-deck-london", text: "Mi nota de Londres · Loop Deck" })}>
            Compartir sin mi voz
          </button>
        )}
        {a.scores.overall >= 85 && a.take && (
          <button className="btn ghost" disabled={clip === "busy"} onClick={() => void clipIt()}>
            {clip === "busy" ? "Creando vídeo…" : "Vídeo: Londres vs yo"}
          </button>
        )}
        {a.scores.overall >= 60 && a.kind !== "tap" && a.kind !== "tap-ear" && (
          <a className="btn ghost" target="_blank" rel="noreferrer" href={challengeLink(a)}>
            Retar a un amigo
          </a>
        )}
        <button className="btn ghost" onClick={() => setRaw(!raw)}>
          {raw ? "Ocultar datos" : "Ver datos"}
        </button>
      </div>
      {a.pitch && a.pitch.take.length > 4 && <PitchCurve take={a.pitch.take} model={a.pitch.model} movement={a.pitch.movement} />}
      {a.pillars && <Pillars p={a.pillars} tune={a.tune} />}
      {(() => {
        const why = whyMissed(a);
        return why ? (
          <p className="flag">
            <strong>Por qué: {MISS_ES[why].title}.</strong> {MISS_ES[why].tip}
          </p>
        ) : null;
      })()}
      {a.scores.rhythm === null && <p className="note">Ritmo: se mide cuando la lección tiene la grabación del modelo.</p>}
      <p className="note">Nota calculada en tu móvil a partir de las palabras, la fluidez y el ritmo. No es un análisis de fonemas.</p>
      {raw && <pre>{JSON.stringify({ ...a, take: undefined, model: undefined }, null, 2)}</pre>}
    </section>
  );
}


/** The voice's rise and fall (Phase 3): the London model's curve and the learner's, in semitones, over time. */
function PitchCurve({ take, model, movement }: { take: (number | null)[]; model: (number | null)[] | null; movement: number }) {
  const W = 300, H = 90;
  const path = (sh: (number | null)[]) => {
    let d = "";
    let pen = false;
    sh.forEach((v, i) => {
      if (v === null) return void (pen = false);
      const x = (i / Math.max(1, sh.length - 1)) * W;
      const y = H / 2 - (v / 12) * (H / 2);
      d += `${pen ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)} `;
      pen = true;
    });
    return d;
  };
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: 90, background: "#0e0c20", borderRadius: 10 }} role="img" aria-label="Curva de entonación">
        <line x1="0" y1={H / 2} x2={W} y2={H / 2} stroke="#332c63" strokeDasharray="4 4" />
        {model && <path d={path(model)} fill="none" stroke="#8d7bff" strokeWidth="3" />}
        {/* The learner's curve, time-warped onto the model's so a slower delivery still lines up. */}
        <path d={path(model ? dtwAlign(model, take) : take)} fill="none" stroke="#fbbf24" strokeWidth="3" />
      </svg>
      <p className="note">
        Entonación: {model ? "morado Londres, amarillo tú. " : ""}
        {movement < 2 ? "Tu voz va bastante plana: sube en la palabra fuerte y deja caer el resto." : "Buen movimiento: tu voz sube y baja como en inglés."}
      </p>
    </div>
  );
}

const TUNE_ES = { fall: "baja", rise: "sube", "fall-rise": "baja y sube", flat: "plana" } as const;

/** The four parts of pronunciation, as estimated on the phone (lib/pillars.ts). */
function Pillars({ p, tune }: { p: NonNullable<Attempt["pillars"]>; tune?: Attempt["tune"] }) {
  const rows: [string, number | null][] = [
    ["Sonidos", p.sound],
    ["Unión (London glue)", p.connected],
    ["Ritmo", p.rhythm],
    ["Entonación", p.tune],
  ];
  return (
    <div>
      <div className="pillars">
        {rows.map(([label, v]) => (
          <div key={label}>
            {label} <strong>{v === null ? "—" : `${v}%`}</strong>
            <i>
              <b style={{ width: `${v ?? 0}%` }} />
            </i>
          </div>
        ))}
      </div>
      <p className="note">
        Estimado en tu móvil, a partir de las palabras, el tiempo y la voz (no es un análisis de fonemas).
        {tune?.heard ? ` Tu final: ${TUNE_ES[tune.heard]}${tune.wanted ? `; aquí pedía: ${TUNE_ES[tune.wanted]}` : ""}.` : ""}
      </p>
    </div>
  );
}

/** Why points went: every deduction named, so the score never feels arbitrary. */
function Deductions({ a }: { a: Attempt }) {
  const missed = a.words.filter((w) => w.status === "missed").map((w) => w.word);
  const near = a.words.filter((w) => w.status === "near").map((w) => w.word);
  const rows: string[] = [];
  if (missed.length) rows.push(`No se oyó: ${missed.slice(0, 4).map((w) => `«${w}»`).join(", ")}`);
  if (near.length) rows.push(`Casi: ${near.slice(0, 3).map((w) => `«${w}»`).join(", ")}`);
  if (a.timing.pauses) rows.push(`${a.timing.pauses} pausa${a.timing.pauses > 1 ? "s" : ""} larga${a.timing.pauses > 1 ? "s" : ""} (−8 cada una en fluidez)`);
  if (a.timing.wordsPerSec && a.timing.wordsPerSec < 1.5) rows.push(`Muy despacio: ${a.timing.wordsPerSec} palabras por segundo (lo natural, de 2 a 4)`);
  if (a.scores.rhythm !== null && a.scores.rhythm < 60) rows.push(`El ritmo no siguió al modelo (${a.scores.rhythm}%)`);
  for (const f of a.flags.slice(0, 2)) rows.push(f.note);
  const tip = articulationTip(a.flags.map((f) => f.tag), missed);
  if (tip) rows.push(tip);
  if (!rows.length) return null;
  return (
    <details className="deductions">
      <summary>¿Por qué perdí puntos?</summary>
      <ul>
        {rows.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
    </details>
  );
}


/**
 * A WhatsApp challenge: the line and your score, no name and no voice. The link opens /reto with the same line for the
 * friend to try.
 */
function challengeLink(a: Attempt): string {
  const origin = typeof location === "undefined" ? "" : location.origin;
  const url = `${origin}/reto?l=${encodeURIComponent(a.lessonId)}&s=${encodeURIComponent(a.segmentId.replace(/\.\d+$/, ""))}&n=${a.scores.overall}`;
  return `https://wa.me/?text=${encodeURIComponent(`He sacado un ${a.scores.overall}% diciendo «${a.target}» con acento de Londres. ¿Me ganas? ${url}`)}`;
}
