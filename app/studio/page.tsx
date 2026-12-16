"use client";
/**
 * The studio, for the course's author: open a lesson, record every line in your own voice (one button per line, in the
 * browser), hear it back, and publish. A recorded line replaces the device's voice for that line everywhere. Behind the
 * studio PIN (STUDIO_PIN), which the server checks on every save.
 */
import { useEffect, useRef, useState } from "react";
import type { Lesson } from "@/lib/types";
import { recordable } from "@/lib/validate";
import { CURRICULUM } from "@/content/curriculum";

const WHO: Record<string, string> = { guide: "Guide", a: "Ana (Student A)", b: "Diego (Student B)", local: "Londoner (street)" };

export default function Studio() {
  const [pin, setPin] = useState("");
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const [lessonId, setLessonId] = useState("l01");
  const [text, setText] = useState("");
  const [stems, setStems] = useState<Record<string, string>>({});
  const [rec, setRec] = useState<string | null>(null);
  const mr = useRef<MediaRecorder | null>(null);

  const load = async (id: string) => {
    const r = await fetch(`/api/lessons?id=${encodeURIComponent(id)}`);
    if (!r.ok) {
      const m = CURRICULUM.find((c) => `l${String(c.n).padStart(2, "0")}` === id);
      const blank: Lesson = { id, module: m?.n || 1, title: m?.title || "", titleEs: m?.titleEs || "", goalEs: m ? `Decir: ${m.canSay.join(", ")}` : "", minutes: 15, segments: [{ id: "s01", kind: "say", voice: "guide", lang: "es", text: "" }] };
      setText(JSON.stringify(blank, null, 2));
      setStems({});
      return;
    }
    const j = (await r.json()) as { lesson: Lesson; stems: Record<string, string> };
    setText(JSON.stringify(j.lesson, null, 2));
    setStems(j.stems);
  };
  useEffect(() => {
    if (open) void load(lessonId);
  }, [open, lessonId]);

  const enter = async () => {
    const r = await fetch("/api/studio/lesson", { headers: { "x-studio-pin": pin } });
    const j = (await r.json()) as { ok: boolean; supabase: boolean };
    if (!j.ok) return setMsg("PIN incorrecto.");
    setOpen(true);
    setMsg(j.supabase ? "" : "Supabase no está configurado: puedes editar, pero no guardar ni grabar todavía.");
  };

  let lesson: Lesson | null = null;
  try {
    lesson = JSON.parse(text) as Lesson;
  } catch {
    lesson = null;
  }

  /** Draft this module's lesson with AI into the editor (Phase 3). Nothing is saved until Guardar or Publicar. */
  const [drafting, setDrafting] = useState(false);
  const draft = async () => {
    setDrafting(true);
    setMsg("Escribiendo un borrador (1–2 minutos)…");
    try {
      const r = await fetch("/api/studio/draft", { method: "POST", headers: { "content-type": "application/json", "x-studio-pin": pin }, body: JSON.stringify({ module: Number(lessonId.slice(1)) }) });
      const j = (await r.json()) as { lesson?: Lesson; error?: string; raw?: string };
      if (j.lesson) {
        setText(JSON.stringify(j.lesson, null, 2));
        setMsg("Borrador listo. Revísalo, guárdalo y graba las líneas.");
      } else {
        if (j.raw) setText(j.raw);
        setMsg(`Borrador: ${j.error}`);
      }
    } finally {
      setDrafting(false);
    }
  };

  const save = async (publish: boolean) => {
    const r = await fetch("/api/studio/lesson", { method: "POST", headers: { "content-type": "application/json", "x-studio-pin": pin }, body: JSON.stringify({ script: lesson, publish }) });
    const j = (await r.json()) as { error?: string };
    setMsg(j.error ? `No se guardó: ${j.error}` : publish ? "Publicada." : "Guardada (sin publicar).");
  };

  const record = async (line: { id: string; voice: string }) => {
    if (rec === line.id) {
      mr.current?.stop();
      return;
    }
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const m = new MediaRecorder(stream);
    const chunks: Blob[] = [];
    m.ondataavailable = (e) => chunks.push(e.data);
    m.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      setRec(null);
      const blob = new Blob(chunks, { type: m.mimeType || "audio/webm" });
      const f = new FormData();
      f.set("lessonId", lessonId);
      f.set("segmentId", line.id);
      f.set("voice", line.voice);
      f.set("file", blob, `${line.id}.webm`);
      const r = await fetch("/api/studio/stem", { method: "POST", headers: { "x-studio-pin": pin }, body: f });
      const j = (await r.json()) as { url?: string; error?: string };
      if (j.url) setStems((s) => ({ ...s, [line.id]: j.url! }));
      else setMsg(`No se subió: ${j.error}`);
    };
    mr.current = m;
    m.start();
    setRec(line.id);
  };

  if (!open)
    return (
      <section className="card">
        <h1>Studio</h1>
        <p className="note">Para el autor del curso.</p>
        <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="PIN" onKeyDown={(e) => e.key === "Enter" && void enter()} />
        <div className="row">
          <button className="btn" onClick={() => void enter()}>
            Entrar
          </button>
        </div>
        {msg && <p className="flag">{msg}</p>}
      </section>
    );

  const lines = lesson ? recordable(lesson) : [];
  const done = lines.filter((l) => stems[l.id]).length;
  return (
    <>
      <h1>Studio</h1>
      <label className="row">
        Lección
        <select value={lessonId} onChange={(e) => setLessonId(e.target.value)}>
          {CURRICULUM.map((c) => (
            <option key={c.n} value={`l${String(c.n).padStart(2, "0")}`}>
              {c.n}. {c.title}
            </option>
          ))}
        </select>
      </label>
      {msg && <p className="flag">{msg}</p>}
      <p className="note">
        <a href="/studio/insights">Ver lo más difícil del curso →</a>
      </p>
      <section className="card">
        <h3>
          Grabar tu voz · {done}/{lines.length} líneas
        </h3>
        <p className="note">Cada línea grabada sustituye la voz del móvil. Graba en un sitio tranquilo, a 20 cm del micro.</p>
        {lines.map((l) => (
          <div key={l.id} className="seg">
            <div>
              <small>
                {l.id} · {WHO[l.voice]} · {l.lang}
              </small>
              <div>{l.text}</div>
            </div>
            <div className="row" style={{ marginTop: 0 }}>
              {stems[l.id] && (
                <button className="btn ghost" onClick={() => void new Audio(stems[l.id]).play()}>
                  ▶
                </button>
              )}
              <button className="btn" onClick={() => void record(l)}>
                {rec === l.id ? "■ Parar" : stems[l.id] ? "Regrabar" : "● Grabar"}
              </button>
            </div>
          </div>
        ))}
      </section>
      <section className="card">
        <h3>Guion (JSON)</h3>
        <textarea rows={18} value={text} onChange={(e) => setText(e.target.value)} />
        {!lesson && <p className="flag">El JSON no es válido.</p>}
        <div className="row">
          <button className="btn ghost" disabled={drafting} onClick={() => void draft()}>
            {drafting ? "Escribiendo…" : "✨ Borrador con IA"}
          </button>
          <button className="btn ghost" disabled={!lesson} onClick={() => void save(false)}>
            Guardar
          </button>
          <button className="btn" disabled={!lesson} onClick={() => void save(true)}>
            Publicar
          </button>
        </div>
      </section>
    </>
  );
}
