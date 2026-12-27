"use client";
/**
 * Record these first (27 Dec, growth #11): the 100 lines learners hear most on each course, with what's already
 * recorded ticked off. Record a line, it's trimmed and levelled on this computer (lib/studio-audio.ts), uploaded with
 * the studio PIN, and the lesson plays it instead of the device voice from then on (both courses).
 */
import { useRef, useState } from "react";
import { recordFirst, type RecLine } from "@/lib/record-first";
import { processTake } from "@/lib/studio-audio";

const WHO: Record<string, string> = { "es|a": "🇪🇸 Español (voz de mujer: Marta)", "es|guide": "🇪🇸 Español (guía)", "en|a": "🇬🇧 Inglés (voz de mujer: Ellie)", "en|guide": "🇬🇧 Inglés (guía)", "en|b": "🇬🇧 Inglés (Diego, el alumno)", "en|local": "🇬🇧 Inglés (londinense)" };

export default function RecordFirst() {
  const [pin, setPin] = useState("");
  const [done, setDone] = useState<Set<string> | null>(null);
  const [course, setCourse] = useState<"es" | "en">("es");
  const [busy, setBusy] = useState<string>("");
  const [msg, setMsg] = useState("");
  const rec = useRef<MediaRecorder | null>(null);
  const lines = recordFirst(course);
  const load = async () => {
    const r = await fetch("/api/stems?all=1", { headers: { "x-studio-pin": pin } });
    const j = (await r.json().catch(() => ({}))) as { done?: string[]; error?: string };
    if (j.error) return setMsg(j.error);
    setDone(new Set(j.done ?? []));
  };
  const key = (l: RecLine) => `${l.lessonId}|${l.segmentId}`;
  const start = async (l: RecLine) => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    const chunks: Blob[] = [];
    const m = new MediaRecorder(stream);
    m.ondataavailable = (e) => chunks.push(e.data);
    m.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      setBusy(`${key(l)}:up`);
      let file: Blob = new Blob(chunks, { type: m.mimeType || "audio/webm" });
      try {
        file = (await processTake(file)).blob;
      } catch {
        /* uploaded as recorded */
      }
      const f = new FormData();
      f.set("lessonId", l.lessonId);
      f.set("segmentId", l.segmentId);
      f.set("voice", l.voice);
      f.set("file", file, `${l.segmentId}.${file.type.includes("wav") ? "wav" : "webm"}`);
      const r = await fetch("/api/studio/stem", { method: "POST", headers: { "x-studio-pin": pin }, body: f });
      const j = (await r.json().catch(() => ({}))) as { url?: string; error?: string };
      setBusy("");
      if (j.url) setDone((d) => new Set([...(d ?? []), key(l)]));
      else setMsg(`No se subió: ${j.error ?? "error"}`);
    };
    rec.current = m;
    m.start();
    setBusy(key(l));
  };
  const stop = () => rec.current?.state === "recording" && rec.current.stop();
  const count = done ? lines.filter((l) => done.has(key(l))).length : 0;
  return (
    <>
      <h1>Graba esto primero</h1>
      <p className="note">Las 100 frases que más se oyen en cada curso: las de las primeras lecciones y las que se repiten. Cada grabación sustituye a la voz del dispositivo en esa lección.</p>
      {!done ? (
        <section className="card">
          <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="PIN" onKeyDown={(e) => e.key === "Enter" && void load()} />
          <div className="row">
            <button className="btn" onClick={() => void load()}>
              Ver
            </button>
          </div>
          {msg && <p className="flag">{msg}</p>}
        </section>
      ) : (
        <>
          <div className="row">
            <button className={`rp-chip${course === "es" ? " on" : ""}`} onClick={() => setCourse("es")}>
              Curso de español
            </button>
            <button className={`rp-chip${course === "en" ? " on" : ""}`} onClick={() => setCourse("en")}>
              Curso de inglés
            </button>
          </div>
          <p className="note">
            {count} de {lines.length} grabadas.
          </p>
          {msg && <p className="flag">{msg}</p>}
          <ol className="rec-first">
            {lines.map((l) => {
              const k = key(l);
              const ok = done.has(k);
              return (
                <li key={k} className={ok ? "ok" : ""}>
                  <div>
                    <b lang={l.lang}>{l.text}</b>
                    <small className="note">
                      {WHO[`${l.lang}|${l.voice}`] ?? l.voice} · {l.lessonTitle}
                      {l.uses > 1 ? ` · se oye en ${l.uses} sitios` : ""}
                    </small>
                  </div>
                  {busy === k ? (
                    <button className="btn" onClick={stop}>
                      ⏹ Parar
                    </button>
                  ) : busy === `${k}:up` ? (
                    <span className="note">Subiendo…</span>
                  ) : (
                    <button className="btn ghost" disabled={!!busy} onClick={() => void start(l)}>
                      {ok ? "✓ Regrabar" : "🎙 Grabar"}
                    </button>
                  )}
                </li>
              );
            })}
          </ol>
        </>
      )}
    </>
  );
}
