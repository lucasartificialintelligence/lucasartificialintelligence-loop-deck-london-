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
  const [clip, setClip] = useState<"" | "busy">("");
  /**
   * A short vertical video (Phase 2): the phrase and the score on screen, a moving waveform, the London model then the
   * learner's take, recorded in the browser from a canvas and the two sounds. Shared through the phone, or downloaded.
   */
  const makeClip = async () => {
    setClip("busy");
    try {
      const c = document.createElement("canvas");
      c.width = 720;
      c.height = 1280;
      const g = c.getContext("2d")!;
      const ac = new AudioContext();
      const dest = ac.createMediaStreamDestination();
      const an = ac.createAnalyser();
      an.fftSize = 1024;
      an.connect(dest);
      const load = async (u: string) => ac.decodeAudioData(await (await fetch(u)).arrayBuffer());
      const parts: { label: string; buf: AudioBuffer }[] = [];
      if (a.model) parts.push({ label: "Londres", buf: await load(a.model) });
      parts.push({ label: "Yo", buf: await load(a.take!) });
      const stream = new MediaStream([...c.captureStream(30).getVideoTracks(), ...dest.stream.getAudioTracks()]);
      const rec = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      rec.ondataavailable = (e) => chunks.push(e.data);
      const done = new Promise<void>((r) => (rec.onstop = () => r()));
      rec.start();
      const wave = new Uint8Array(an.fftSize);
      let label = "";
      let on = true;
      const draw = () => {
        if (!on) return;
        g.fillStyle = "#14112b";
        g.fillRect(0, 0, 720, 1280);
        g.fillStyle = "#b9a7ff";
        g.font = "700 30px system-ui";
        g.fillText("LOOP DECK · LONDON ENGLISH", 50, 110);
        g.fillStyle = "#ffffff";
        g.font = "800 48px system-ui";
        wrap(g, `“${a.target}”`, 50, 230, 620, 58);
        g.fillStyle = "#8d7bff";
        g.font = "900 150px system-ui";
        g.fillText(`${a.scores.overall}%`, 50, 1060);
        g.fillStyle = "#e9e6ff";
        g.font = "700 40px system-ui";
        g.fillText(label, 50, 560);
        an.getByteTimeDomainData(wave);
        g.strokeStyle = label === "Yo" ? "#fbbf24" : "#8d7bff";
        g.lineWidth = 6;
        g.beginPath();
        for (let i = 0; i < wave.length; i += 8) {
          const x = 50 + (i / wave.length) * 620;
          const y = 760 + ((wave[i]! - 128) / 128) * 160;
          if (i) g.lineTo(x, y);
          else g.moveTo(x, y);
        }
        g.stroke();
        requestAnimationFrame(draw);
      };
      draw();
      for (const part of parts) {
        label = part.label;
        const src = ac.createBufferSource();
        src.buffer = part.buf;
        src.connect(an);
        await new Promise<void>((r) => {
          src.onended = () => r();
          src.start();
        });
        await new Promise((r) => setTimeout(r, 400));
      }
      on = false;
      rec.stop();
      await done;
      void ac.close();
      const blob = new Blob(chunks, { type: rec.mimeType || "video/webm" });
      const ext = blob.type.includes("mp4") ? "mp4" : "webm";
      const file = new File([blob], `loop-deck-london.${ext}`, { type: blob.type });
      if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], text: "Londres vs yo · Loop Deck" }).catch(() => {});
      else {
        const l = document.createElement("a");
        l.href = URL.createObjectURL(blob);
        l.download = file.name;
        l.click();
      }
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
        {a.scores.overall >= 85 && a.take && (
          <button className="btn ghost" disabled={clip === "busy"} onClick={() => void makeClip()}>
            {clip === "busy" ? "Creando vídeo…" : "Vídeo: Londres vs yo"}
          </button>
        )}
        <button className="btn ghost" onClick={() => setRaw(!raw)}>
          {raw ? "Ocultar datos" : "Ver datos"}
        </button>
      </div>
      {a.pitch && a.pitch.take.length > 4 && <PitchCurve take={a.pitch.take} model={a.pitch.model} movement={a.pitch.movement} />}
      {a.pillars && <Pillars p={a.pillars} tune={a.tune} />}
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
        <path d={path(take)} fill="none" stroke="#fbbf24" strokeWidth="3" />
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

