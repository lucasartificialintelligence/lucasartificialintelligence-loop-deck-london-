"use client";
/**
 * A voice actor's page, from a guest link: the lines of one voice in one lesson, each with Record, Listen and Redo.
 * No PIN, no script, no other voice. Takes are trimmed and levelled like the studio's before upload.
 */
import { useEffect, useRef, useState } from "react";
import type { Lesson } from "@/lib/types";
import { recordable } from "@/lib/validate";
import { processTake } from "@/lib/studio-audio";

type Line = { id: string; voice: string; lang: string; text: string };
const WHO: Record<string, string> = { guide: "Guide", a: "Ana", b: "Diego", local: "Londoner" };

export default function Guest() {
  const [token, setToken] = useState("");
  const [grant, setGrant] = useState<{ lessonId: string; voice: string; until: string } | null>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [title, setTitle] = useState("");
  const [stems, setStems] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("Abriendo…");
  const [rec, setRec] = useState<string | null>(null);
  const [note, setNote] = useState<Record<string, string>>({});
  const mr = useRef<MediaRecorder | null>(null);

  useEffect(() => {
    const t = new URLSearchParams(location.search).get("t") || "";
    setToken(t);
    void (async () => {
      const g = await fetch(`/api/studio/guest?t=${encodeURIComponent(t)}`);
      const j = (await g.json()) as { lessonId?: string; voice?: string; until?: string; error?: string };
      if (!j.lessonId || !j.voice) return setMsg(j.error || "Este enlace no es válido.");
      setGrant({ lessonId: j.lessonId, voice: j.voice, until: j.until || "" });
      const r = await fetch(`/api/lessons?id=${encodeURIComponent(j.lessonId)}&t=${Date.now()}`, { cache: "no-store" });
      if (!r.ok) return setMsg("Esta lección todavía no está publicada.");
      const l = (await r.json()) as { lesson: Lesson; stems: Record<string, string> };
      setTitle(l.lesson.titleEs);
      setLines(recordable(l.lesson).filter((x) => x.voice === j.voice));
      setStems(l.stems);
      setMsg("");
    })();
  }, []);

  const record = async (line: Line) => {
    if (rec === line.id) return mr.current?.stop();
    if (rec) return;
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    const m = new MediaRecorder(stream);
    const chunks: Blob[] = [];
    m.ondataavailable = (e) => chunks.push(e.data);
    m.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      setRec(null);
      const raw = new Blob(chunks, { type: m.mimeType || "audio/webm" });
      let file: Blob = raw;
      let n = "";
      try {
        const c = await processTake(raw);
        file = c.blob;
        n = c.clipped ? "⚠ Saturó: grábala un poco más lejos." : c.tooQuiet ? "⚠ Muy baja: acércate al micro." : `✓ ${(c.ms / 1000).toFixed(1)} s`;
      } catch {
        n = "Subida sin limpiar.";
      }
      setNote((x) => ({ ...x, [line.id]: "Subiendo…" }));
      const f = new FormData();
      f.set("lessonId", grant!.lessonId);
      f.set("segmentId", line.id);
      f.set("voice", line.voice);
      f.set("file", file, `${line.id}.${file.type.includes("wav") ? "wav" : "webm"}`);
      const r = await fetch("/api/studio/stem", { method: "POST", headers: { "x-guest-token": token }, body: f });
      const j = (await r.json()) as { url?: string; error?: string };
      if (j.url) setStems((s) => ({ ...s, [line.id]: j.url! }));
      setNote((x) => ({ ...x, [line.id]: j.url ? n : `No se subió: ${j.error}` }));
    };
    mr.current = m;
    m.start();
    setRec(line.id);
  };

  if (!grant || msg)
    return (
      <section className="card">
        <h1>Grabar voces</h1>
        <p>{msg}</p>
      </section>
    );
  const done = lines.filter((l) => stems[l.id]).length;
  return (
    <>
      <h1>
        {title}: la voz de {WHO[grant.voice] || grant.voice}
      </h1>
      <p className="note">
        {done}/{lines.length} líneas. Un sitio tranquilo, a 20 cm del micro, con naturalidad. El enlace vale hasta el {new Date(grant.until).toLocaleDateString("es")}.
      </p>
      <section className="card">
        {lines.map((l) => (
          <div key={l.id} className={`seg ${rec === l.id ? "live" : ""}`}>
            <div>
              <small>
                {l.id} · {l.lang}
              </small>
              <div style={{ fontSize: 20 }}>{l.text}</div>
              {note[l.id] && <small className="note">{note[l.id]}</small>}
            </div>
            <div className="row" style={{ marginTop: 0 }}>
              {stems[l.id] && (
                <button className="btn ghost" onClick={() => void new Audio(stems[l.id]).play()}>
                  ▶
                </button>
              )}
              <button className="btn" disabled={!!rec && rec !== l.id} onClick={() => void record(l)}>
                {rec === l.id ? "■ Parar" : stems[l.id] ? "Repetir" : "● Grabar"}
              </button>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
