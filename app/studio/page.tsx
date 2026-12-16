"use client";
/**
 * The studio, for the course's author: open a lesson, record every line in your own voice (one button per line, in the
 * browser), hear it back, and publish. A recorded line replaces the device's voice for that line everywhere. Behind the
 * studio PIN (STUDIO_PIN), which the server checks on every save.
 *
 * Built for long sittings: tabs show one voice's lines only (so a friend recording Ana sees just Ana); a live level
 * meter flashes when the mic clips; every take is trimmed and levelled before upload, so the voices match; and in
 * continuous mode the space bar stops a take and starts the next unrecorded line.
 */
import { useEffect, useRef, useState } from "react";
import type { Lesson } from "@/lib/types";
import { recordable } from "@/lib/validate";
import { ALL_OUTLINES } from "@/content/curriculum";
import { ALL_LESSONS, EXTRA_LESSONS } from "@/lib/lessons-list";
import { processTake } from "@/lib/studio-audio";

type Line = { id: string; voice: string; lang: string; text: string };
const TABS: { key: string; label: string; keep: (l: Line) => boolean }[] = [
  { key: "all", label: "Todas", keep: () => true },
  { key: "guide-es", label: "Guide (es)", keep: (l) => l.voice === "guide" && l.lang === "es" },
  { key: "guide-en", label: "Guide (en)", keep: (l) => l.voice === "guide" && l.lang === "en" },
  { key: "a", label: "Ana", keep: (l) => l.voice === "a" },
  { key: "b", label: "Diego", keep: (l) => l.voice === "b" },
  { key: "local", label: "Londoner", keep: (l) => l.voice === "local" },
];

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
  const [tab, setTab] = useState("all");
  const [level, setLevel] = useState(0);
  const [clip, setClip] = useState(false);
  const [continuous, setContinuous] = useState(false);
  const [busy, setBusy] = useState<Record<string, string>>({});
  const nextAfter = useRef<string | null>(null);
  // The re-record queue: lines flagged by the clean-up (clipped, too quiet) or by ear (⚑), kept on this computer.
  const FLAGS = "loopdeck.studio.flags";
  const [flags, setFlags] = useState<Record<string, string>>({});
  const [byVoice, setByVoice] = useState(false);
  useEffect(() => {
    try {
      setFlags((JSON.parse(localStorage.getItem(FLAGS) || "{}") as Record<string, Record<string, string>>)[lessonId] || {});
    } catch {
      setFlags({});
    }
  }, [lessonId]);
  const flag = (id: string, why: string | null) =>
    setFlags((f) => {
      const next = { ...f };
      if (why) next[id] = why;
      else delete next[id];
      try {
        const all = JSON.parse(localStorage.getItem(FLAGS) || "{}") as Record<string, Record<string, string>>;
        all[lessonId] = next;
        localStorage.setItem(FLAGS, JSON.stringify(all));
      } catch {
        /* private mode */
      }
      return next;
    });

  const load = async (id: string) => {
    const r = await fetch(`/api/lessons?id=${encodeURIComponent(id)}`);
    if (!r.ok) {
      const m = ALL_OUTLINES.find((c) => `l${String(c.n).padStart(2, "0")}` === id);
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
    const n = Object.keys(flags).length;
    if (publish && n && !window.confirm(`Hay ${n} línea(s) marcadas para regrabar. ¿Publicar igualmente?`)) return;
    const r = await fetch("/api/studio/lesson", { method: "POST", headers: { "content-type": "application/json", "x-studio-pin": pin }, body: JSON.stringify({ script: lesson, publish }) });
    const j = (await r.json()) as { error?: string };
    setMsg(j.error ? `No se guardó: ${j.error}` : publish ? "Publicada." : "Guardada (sin publicar).");
  };

  const record = async (line: Line) => {
    if (rec === line.id) {
      mr.current?.stop();
      return;
    }
    if (rec) return;
    // Studio takes: the raw mic, no phone-call processing (it pumps the level and smears the consonants).
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    const ac = new AudioContext();
    const an = ac.createAnalyser();
    an.fftSize = 1024;
    ac.createMediaStreamSource(stream).connect(an);
    const buf = new Float32Array(an.fftSize);
    let live = true;
    setClip(false);
    const meter = () => {
      if (!live) return;
      an.getFloatTimeDomainData(buf);
      let peak = 0;
      for (const v of buf) peak = Math.max(peak, Math.abs(v));
      setLevel(peak);
      if (peak >= 0.98) setClip(true);
      requestAnimationFrame(meter);
    };
    meter();
    const m = new MediaRecorder(stream);
    const chunks: Blob[] = [];
    m.ondataavailable = (e) => chunks.push(e.data);
    m.onstop = async () => {
      live = false;
      setLevel(0);
      stream.getTracks().forEach((t) => t.stop());
      void ac.close();
      setRec(null);
      const raw = new Blob(chunks, { type: m.mimeType || "audio/webm" });
      setBusy((b) => ({ ...b, [line.id]: "Limpiando…" }));
      // Trim and level; if the browser can't decode its own recording, the raw take goes up as it is.
      let file: Blob = raw;
      let note = "";
      try {
        const c = await processTake(raw);
        file = c.blob;
        note = `${(c.ms / 1000).toFixed(1)} s · recortado ${c.cutMs} ms · ${c.gainDb >= 0 ? "+" : ""}${c.gainDb} dB${c.clipped ? " · ⚠ saturó: regrábala un poco más lejos" : ""}${c.tooQuiet ? " · ⚠ muy bajo: acércate al micro" : ""}`;
        flag(line.id, c.clipped ? "Saturó" : c.tooQuiet ? "Muy bajo" : null);
      } catch {
        note = "sin limpiar (este navegador no la pudo leer)";
      }
      setBusy((b) => ({ ...b, [line.id]: "Subiendo…" }));
      const f = new FormData();
      f.set("lessonId", lessonId);
      f.set("segmentId", line.id);
      f.set("voice", line.voice);
      f.set("file", file, `${line.id}.${file.type.includes("wav") ? "wav" : "webm"}`);
      const r = await fetch("/api/studio/stem", { method: "POST", headers: { "x-studio-pin": pin }, body: f });
      const j = (await r.json()) as { url?: string; error?: string };
      if (j.url) {
        setStems((s) => ({ ...s, [line.id]: j.url! }));
        setBusy((b) => ({ ...b, [line.id]: note }));
      } else {
        setBusy((b) => ({ ...b, [line.id]: "" }));
        setMsg(`No se subió: ${j.error}`);
      }
    };
    mr.current = m;
    m.start();
    setRec(line.id);
  };

  // Continuous mode: space stops the take and starts the next unrecorded line in this tab; with nothing recording, it
  // starts the first unrecorded one. Ignored while typing in the script.
  // Grouped by voice (Guide in English, then Spanish, Diego, Ana, the Londoner), so one person records in one sitting.
  const VOICE_ORDER = ["guide-en", "guide-es", "b-en", "a-en", "local-en"];
  const rank = (l: Line) => {
    const k = VOICE_ORDER.indexOf(`${l.voice}-${l.lang}`);
    return k < 0 ? 9 : k;
  };
  const filtered = (lesson ? recordable(lesson) : []).filter((l) => (tab === "flags" ? !!flags[l.id] : (TABS.find((t) => t.key === tab) || TABS[0]!).keep(l)));
  const shown = byVoice ? [...filtered].sort((x, y) => rank(x) - rank(y)) : filtered;
  const nextUnrecorded = (after: string | null) => {
    const from = after ? shown.findIndex((l) => l.id === after) + 1 : 0;
    return [...shown.slice(from), ...shown.slice(0, from)].find((l) => !stems[l.id] && l.id !== after) || null;
  };
  useEffect(() => {
    if (!continuous) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space" || /^(TEXTAREA|INPUT|SELECT)$/.test((e.target as HTMLElement).tagName)) return;
      e.preventDefault();
      if (rec) {
        nextAfter.current = rec;
        mr.current?.stop();
      } else {
        const n = nextUnrecorded(null);
        if (n) void record(n);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  // After a take stops in continuous mode, the next line starts once the mic is free.
  useEffect(() => {
    if (rec || !nextAfter.current) return;
    const n = nextUnrecorded(nextAfter.current);
    nextAfter.current = null;
    if (n) void record(n);
  }, [rec]);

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
          {ALL_OUTLINES.map((c) => (
            <option key={c.n} value={`l${String(c.n).padStart(2, "0")}`}>
              {c.n}. {c.title}
            </option>
          ))}
          {EXTRA_LESSONS.map((l) => (
            <option key={l.id} value={l.id}>
              {l.titleEs}
            </option>
          ))}
        </select>
      </label>
      {msg && <p className="flag">{msg}</p>}
      <p className="note">
        <a href="/studio/insights">Ver lo más difícil del curso →</a> · <a href="/studio/calibrate">Calibrar las notas →</a>
      </p>
      <Block1 pin={pin} current={lessonId} onPick={setLessonId} />
      <section className="card">
        <h3>
          Grabar tu voz · {done}/{lines.length} líneas
        </h3>
        <p className="note">Cada línea grabada sustituye la voz del móvil. Graba en un sitio tranquilo, a 20 cm del micro. Cada toma se recorta y se nivela sola antes de subir.</p>
        <div className="tabs" role="tablist">
          {TABS.map((t) => {
            const n = lines.filter(t.keep);
            if (t.key !== "all" && !n.length) return null;
            return (
              <button key={t.key} role="tab" aria-selected={tab === t.key} className={tab === t.key ? "on" : ""} onClick={() => setTab(t.key)}>
                {t.label} <small>{n.filter((l) => stems[l.id]).length}/{n.length}</small>
              </button>
            );
          })}
          {Object.keys(flags).length > 0 && (
            <button role="tab" aria-selected={tab === "flags"} className={tab === "flags" ? "on" : ""} onClick={() => setTab("flags")}>
              ⚑ Regrabar <small>{Object.keys(flags).length}</small>
            </button>
          )}
        </div>
        <label className="check">
          <input type="checkbox" checked={byVoice} onChange={(e) => setByVoice(e.target.checked)} /> Agrupar por voz (Guide en inglés, en español, Diego, Ana, Londoner)
        </label>
        <label className="check">
          <input type="checkbox" checked={continuous} onChange={(e) => setContinuous(e.target.checked)} /> Modo continuo: la barra espaciadora para la toma y empieza la siguiente sin grabar
        </label>
        {rec && (
          <div className={`meter ${clip ? "clip" : ""}`} aria-label="Nivel del micro">
            <div style={{ width: `${Math.min(100, Math.round(level * 100))}%` }} />
            <span>{clip ? "¡Satura! Aléjate un poco" : "Nivel"}</span>
          </div>
        )}
        {shown.map((l) => (
          <div key={l.id} className={`seg ${rec === l.id ? "live" : ""}`}>
            <div>
              <small>
                {l.id} · {WHO[l.voice]} · {l.lang}
              </small>
              <div>{l.text}</div>
              {busy[l.id] && <small className="note">{busy[l.id]}</small>}
              {flags[l.id] && <small className="flag"> ⚑ {flags[l.id]}</small>}
            </div>
            <div className="row" style={{ marginTop: 0 }}>
              {stems[l.id] && (
                <button className="btn ghost" onClick={() => void new Audio(stems[l.id]).play()}>
                  ▶
                </button>
              )}
              {stems[l.id] && (
                <button className="btn ghost" title="Marcar para regrabar" aria-pressed={!!flags[l.id]} onClick={() => flag(l.id, flags[l.id] ? null : "Suena raro (ritmo, tono)")}>
                  ⚑
                </button>
              )}
              <button className="btn" disabled={!!rec && rec !== l.id} onClick={() => void record(l)}>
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

/**
 * Block 1 first (lessons 1–4 and the glottal-stop lab): a complete, real-voice first hour beats everything else. How many
 * lines each has recorded, tap to open it.
 */
const BLOCK_1 = ["l01", "l02", "l03", "l04", "lab-cuts"];
function Block1({ pin, current, onPick }: { pin: string; current: string; onPick: (id: string) => void }) {
  const [rec, setRec] = useState<Record<string, string[]> | null>(null);
  useEffect(() => {
    void fetch(`/api/studio/progress?ids=${BLOCK_1.join(",")}`, { headers: { "x-studio-pin": pin } })
      .then((r) => r.json() as Promise<{ recorded?: Record<string, string[]> }>)
      .then((j) => setRec(j.recorded || {}))
      .catch(() => setRec({}));
  }, [pin, current]);
  const lessons = BLOCK_1.map((id) => ALL_LESSONS.find((l) => l.id === id)).filter((l): l is Lesson => !!l);
  const rows = lessons.map((l) => {
    const lines = recordable(l);
    const done = lines.filter((x) => (rec?.[l.id] || []).includes(x.id)).length;
    return { l, done, total: lines.length };
  });
  const done = rows.reduce((a, r) => a + r.done, 0);
  const total = rows.reduce((a, r) => a + r.total, 0);
  return (
    <section className="card">
      <h3>
        Bloque 1 con voces reales · {done}/{total} líneas
      </h3>
      <p className="note">Lo primero: las lecciones 1–4 y el laboratorio de cortes, grabados y nivelados. Luego, a 10 alumnos de prueba.</p>
      <div className="pillars">
        {rows.map((r) => (
          <div key={r.l.id}>
            <a href="#" onClick={(e) => (e.preventDefault(), onPick(r.l.id))}>
              {r.l.titleEs}
            </a>{" "}
            <strong>
              {r.done}/{r.total}
            </strong>
            <i>
              <b style={{ width: `${r.total ? (r.done / r.total) * 100 : 0}%` }} />
            </i>
          </div>
        ))}
      </div>
    </section>
  );
}

