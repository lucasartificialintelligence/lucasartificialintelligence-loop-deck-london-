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
import type { Lesson, PromptSegment } from "@/lib/types";
import { checkLesson, recordable } from "@/lib/validate";
import { ALL_OUTLINES } from "@/content/curriculum";
import { ALL_LESSONS, EXTRA_LESSONS } from "@/lib/lessons-list";
import { LOW_RMS_DB, ROOM_DRIFT_DB, loudnessOutliers, measureStem, processTake } from "@/lib/studio-audio";
import { clock, diffLessons, duplicates, estimateRuntime, orphanStems, publishGate } from "@/lib/studio-tools";
import { zip } from "@/lib/zip";

/** Save a file from the browser. */
function download(name: string, data: BlobPart, type: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([data], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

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
    // The latest saved version, published or not (never the five-minute public cache).
    const r = await fetch(`/api/studio/lesson?id=${encodeURIComponent(id)}`, { headers: { "x-studio-pin": pin }, cache: "no-store" });
    setDirty(false);
    setDiff(null);
    setVersions(null);
    setReport(null);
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
  // Unsaved script changes: warn before leaving the page.
  const [dirty, setDirty] = useState(false);
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  const [diff, setDiff] = useState<ReturnType<typeof diffLessons> | "same" | "new" | null>(null);
  const [versions, setVersions] = useState<{ id: number; published: boolean; created_at: string }[] | null>(null);
  const [report, setReport] = useState<{ median: number; off: { id: string; rmsDb: number; by: number }[]; n: number } | null>(null);
  const [tools, setTools] = useState("");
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
    const post = (force: boolean) => fetch("/api/studio/lesson", { method: "POST", headers: { "content-type": "application/json", "x-studio-pin": pin }, body: JSON.stringify({ script: lesson, publish, force }) });
    let r = await post(false);
    let j = (await r.json()) as { error?: string; need?: string[] };
    // The gate: x-ray and rhythm lines need a recording. Publishing anyway is the author's call.
    if (r.status === 409 && j.need && window.confirm(`Faltan grabaciones que la voz del móvil no puede hacer bien: ${j.need.join(", ")}. ¿Publicar igualmente?`)) {
      r = await post(true);
      j = (await r.json()) as { error?: string };
    }
    if (!j.error) setDirty(false);
    setMsg(j.error ? `No se guardó: ${j.error}` : publish ? "Publicada." : `Guardada (sin publicar). Pruébala en el móvil: ${location.origin}/preview/${lessonId}`);
  };

  // Teleprompter: the line big on screen, optionally the line before it played as a reference, then 3-2-1.
  const [prompter, setPrompter] = useState(true);
  const [ghost, setGhost] = useState(false);
  const [ab, setAb] = useState(false);
  const [cue, setCue] = useState<{ line: Line; count: number | null } | null>(null);
  const [low, setLow] = useState(false);
  const floors = useRef<number[]>([]);
  const lastTake = useRef<string | null>(null);
  const [pending, setPending] = useState<{ line: Line; file: Blob; note: string; url: string } | null>(null);
  const record = async (line: Line) => {
    if (rec === line.id) {
      mr.current?.stop();
      return;
    }
    if (rec || cue) return;
    if (prompter) {
      setCue({ line, count: null });
      const k = shown.findIndex((l) => l.id === line.id);
      const before = k > 0 ? shown[k - 1] : null;
      if (ghost && before && stems[before.id]) {
        const a = new Audio(stems[before.id]);
        await new Promise<void>((done) => {
          a.onended = () => done();
          a.onerror = () => done();
          void a.play().catch(() => done());
        });
        await sleep(300);
      }
      for (const n of [3, 2, 1]) {
        setCue({ line, count: n });
        await sleep(700);
      }
      setCue({ line, count: 0 });
    }
    await begin(line);
  };
  const begin = async (line: Line) => {
    // Studio takes: the raw mic, no phone-call processing (it pumps the level and smears the consonants).
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    const ac = new AudioContext();
    const an = ac.createAnalyser();
    an.fftSize = 1024;
    ac.createMediaStreamSource(stream).connect(an);
    const buf = new Float32Array(an.fftSize);
    let live = true;
    setClip(false);
    setLow(false);
    // Too far from the mic: the loudest second so far stays under −35 dBFS RMS after 1.5 s.
    const t0 = performance.now();
    let loudest = 0;
    const meter = () => {
      if (!live) return;
      an.getFloatTimeDomainData(buf);
      let peak = 0;
      let sq = 0;
      for (const v of buf) {
        peak = Math.max(peak, Math.abs(v));
        sq += v * v;
      }
      loudest = Math.max(loudest, Math.sqrt(sq / buf.length));
      setLevel(peak);
      if (peak >= 0.98) setClip(true);
      if (performance.now() - t0 > 1500) setLow(20 * Math.log10(Math.max(1e-9, loudest)) < LOW_RMS_DB);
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
      setCue(null);
      const raw = new Blob(chunks, { type: m.mimeType || "audio/webm" });
      setBusy((b) => ({ ...b, [line.id]: "Limpiando…" }));
      // Trim and level; if the browser can't decode its own recording, the raw take goes up as it is.
      let file: Blob = raw;
      let note = "";
      try {
        const c = await processTake(raw);
        file = c.blob;
        // Room tone: this take's background noise against the session's usual.
        const prev = [...floors.current].sort((a, b) => a - b);
        const usual = prev.length >= 3 ? prev[Math.floor(prev.length / 2)]! : null;
        const drift = usual !== null && Number.isFinite(c.floorDb) && Math.abs(c.floorDb - usual) > ROOM_DRIFT_DB ? Math.round(c.floorDb - usual) : 0;
        if (Number.isFinite(c.floorDb)) floors.current = [...floors.current.slice(-30), c.floorDb];
        note = `${(c.ms / 1000).toFixed(1)} s · recortado ${c.cutMs} ms · ${c.gainDb >= 0 ? "+" : ""}${c.gainDb} dB${c.clipped ? " · ⚠ saturó: regrábala un poco más lejos" : ""}${c.tooQuiet ? ` · ⚠ muy bajo (${c.rmsDb} dBFS): acércate al micro` : ""}${drift ? ` · ⚠ el ruido de fondo suena distinto (${drift > 0 ? "+" : ""}${drift} dB): ¿ventana, nevera, otra sala?` : ""}`;
        flag(line.id, c.clipped ? "Saturó" : c.tooQuiet ? "Muy bajo" : drift ? "Sala distinta" : null);
      } catch {
        note = "sin limpiar (este navegador no la pudo leer)";
      }
      // A/B: with a take already there, hold the new one until the author picks.
      if (ab && stems[line.id]) {
        setBusy((b) => ({ ...b, [line.id]: "Compara A y B" }));
        setPending({ line, file, note, url: URL.createObjectURL(file) });
        return;
      }
      await upload(line, file, note);
    };
    mr.current = m;
    m.start();
    setRec(line.id);
  };
  const upload = async (line: Line, file: Blob, note: string) => {
    {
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
        lastTake.current = j.url;
      } else {
        setBusy((b) => ({ ...b, [line.id]: "" }));
        setMsg(`No se subió: ${j.error}`);
      }
    }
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
  // R: start the next unrecorded line, or stop the take. Enter: hear the last take. (Not while typing.)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/^(TEXTAREA|INPUT|SELECT|BUTTON)$/.test((e.target as HTMLElement).tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        if (rec) mr.current?.stop();
        else {
          const n = nextUnrecorded(null);
          if (n) void record(n);
        }
      } else if (e.key === "Enter" && lastTake.current && !rec) {
        e.preventDefault();
        void new Audio(lastTake.current).play();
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
  const valid = lesson ? checkLesson(lesson) : null;
  const runtime = lesson ? estimateRuntime(lesson) : 0;
  const gate = lesson ? publishGate(lesson, Object.keys(stems)) : [];
  const orphans = lesson ? orphanStems(lesson, Object.keys(stems)) : [];
  const dups = lesson ? duplicates([...ALL_LESSONS.filter((l) => l.id !== lesson!.id), lesson], lesson.id) : [];
  const prompts = (lesson?.segments || []).filter((x): x is PromptSegment => x.kind === "prompt");
  return (
    <>
      {cue && (
        <div className="prompter" role="dialog" aria-label="Teleprompter">
          <div>
            <div className="who">
              {WHO[cue.line.voice]} · {cue.line.lang} · {cue.line.id}
            </div>
            <div className="line">{cue.line.text}</div>
            {cue.count === null ? <div className="who">Escucha la línea anterior…</div> : cue.count > 0 ? <div className="count">{cue.count}</div> : <div className="rec">● Grabando · R o Espacio para parar</div>}
            {rec === cue.line.id && (
              <button className="btn" onClick={() => mr.current?.stop()}>
                ■ Parar
              </button>
            )}
          </div>
        </div>
      )}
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
        <a href="/studio/insights">Ver lo más difícil del curso →</a> · <a href="/studio/calibrate">Calibrar las notas →</a> · <a href="/studio/record-first">Graba esto primero →</a> · <a href="/studio/pack-review">Paquetes de países: revisión y grabación →</a> · <a href="/studio/coverage">Mapa de cobertura →</a> · <a href="/studio/usage">Uso y abandono →</a> · <a href="/studio/find-line">Buscar una frase →</a> · <a href="/studio/backup-drill">Seguridad y restauración →</a> · <a href="/studio/variant-builder">Variantes España / Medellín →</a>
      </p>
      <Block1 pin={pin} current={lessonId} onPick={setLessonId} />
      <section className="card">
        <h3>
          Grabar tu voz · {done}/{lines.length} líneas
        </h3>
        <p className="note">Cada línea grabada sustituye la voz del móvil. Graba en un sitio tranquilo, a 20 cm del micro. Cada toma se recorta y se nivela sola antes de subir. Atajos: R graba la siguiente o para; Intro escucha la última toma.</p>
        {lesson && (
          <p className="note">
            Duración estimada (una estimación): <strong>{clock(runtime)}</strong> (el guion dice {lesson.minutes} min{runtime / 60 < lesson.minutes * 0.5 || runtime / 60 > lesson.minutes * 1.5 ? " · muy lejos: ajusta los minutos o el contenido" : ""})
          </p>
        )}
        {gate.length > 0 && <p className="flag">Antes de publicar, graba: {gate.join(", ")} (la voz del móvil no hace bien el x-ray ni el ritmo).</p>}
        {dups.length > 0 && (
          <details className="note">
            <summary>{dups.length} frase(s) repetidas en otras lecciones</summary>
            {dups.map((d) => (
              <div key={d.text}>
                «{d.text}» · {d.where.join(", ")}
              </div>
            ))}
          </details>
        )}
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
        <label className="check">
          <input type="checkbox" checked={prompter} onChange={(e) => setPrompter(e.target.checked)} /> Teleprompter: la línea en grande y cuenta atrás 3-2-1
        </label>
        <label className="check">
          <input type="checkbox" checked={ghost} disabled={!prompter} onChange={(e) => setGhost(e.target.checked)} /> Oír antes la línea anterior grabada (para igualar tono y ritmo)
        </label>
        <label className="check">
          <input type="checkbox" checked={ab} onChange={(e) => setAb(e.target.checked)} /> Comparar A/B antes de sustituir una toma
        </label>
        {pending && (
          <div className="card" style={{ margin: "8px 0" }}>
            <strong>
              {pending.line.id}: ¿cuál se queda?
            </strong>
            <small className="note"> {pending.note}</small>
            <div className="row">
              <button className="btn ghost" onClick={() => void new Audio(stems[pending.line.id]).play()}>
                ▶ A (la actual)
              </button>
              <button className="btn ghost" onClick={() => void new Audio(pending.url).play()}>
                ▶ B (la nueva)
              </button>
              <button
                className="btn"
                onClick={() => {
                  const p = pending;
                  setPending(null);
                  URL.revokeObjectURL(p.url);
                  void upload(p.line, p.file, p.note);
                }}
              >
                Usar B
              </button>
              <button
                className="btn ghost"
                onClick={() => {
                  URL.revokeObjectURL(pending.url);
                  setBusy((b) => ({ ...b, [pending.line.id]: "Te quedaste con A" }));
                  setPending(null);
                }}
              >
                Quedarme A
              </button>
            </div>
          </div>
        )}
        {rec && (
          <div className={`meter ${clip ? "clip" : ""}`} aria-label="Nivel del micro">
            <div style={{ width: `${Math.min(100, Math.round(level * 100))}%` }} />
            <span>{clip ? "¡Satura! Aléjate un poco" : low ? "Muy bajo: acércate al micro" : "Nivel"}</span>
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
        <textarea
          rows={18}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setDirty(true);
          }}
        />
        {!lesson && <p className="flag">El JSON no es válido.</p>}
        {valid && "error" in valid && <p className="flag">Falta arreglar: {valid.error}</p>}
        {valid && !("error" in valid) && <p className="note">✓ El guion es válido{dirty ? " · cambios sin guardar" : ""}.</p>}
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
        <p className="note">
          <a href={`/preview/${lessonId}`} target="_blank" rel="noreferrer">
            Probar el borrador guardado en el móvil →
          </a>{" "}
          (abre {`/preview/${lessonId}`} en el móvil y mete el PIN)
        </p>
      </section>
      {lesson && <Tools pin={pin} lesson={lesson} lessonId={lessonId} stems={stems} orphans={orphans} prompts={prompts} diff={diff} setDiff={setDiff} versions={versions} setVersions={setVersions} report={report} setReport={setReport} msg={tools} setMsg={setTools} onRestore={(l) => (setText(JSON.stringify(l, null, 2)), setDirty(false))} onEdit={(l) => (setText(JSON.stringify(l, null, 2)), setDirty(true))} onStems={setStems} />}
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


type Diff = ReturnType<typeof diffLessons> | "same" | "new" | null;
type Report = { median: number; off: { id: string; rmsDb: number; by: number }[]; n: number } | null;
type Mistake = { said: string; fix: string; tag?: PromptSegment["tags"][number] };

/**
 * The studio's toolbox for one lesson: compare with the published version, history and rollback, tidy up recordings,
 * a loudness report, Diego variants with AI, guest links for voice actors, and exports (one lesson as a ZIP with its
 * recordings; every lesson as JSON).
 */
function Tools(p: {
  pin: string;
  lesson: Lesson;
  lessonId: string;
  stems: Record<string, string>;
  orphans: string[];
  prompts: PromptSegment[];
  diff: Diff;
  setDiff: (d: Diff) => void;
  versions: { id: number; published: boolean; created_at: string }[] | null;
  setVersions: (v: { id: number; published: boolean; created_at: string }[] | null) => void;
  report: Report;
  setReport: (r: Report) => void;
  msg: string;
  setMsg: (m: string) => void;
  onRestore: (l: Lesson) => void;
  onEdit: (l: Lesson) => void;
  onStems: (s: Record<string, string>) => void;
}) {
  const h = { "x-studio-pin": p.pin };
  const [busy, setBusy] = useState("");
  const [promptId, setPromptId] = useState("");
  const [ideas, setIdeas] = useState<Mistake[]>([]);
  const [voice, setVoice] = useState("b");
  const [guest, setGuest] = useState("");
  const run = async (what: string, f: () => Promise<void>) => {
    setBusy(what);
    try {
      await f();
    } catch (e) {
      p.setMsg(`${what}: ${e instanceof Error ? e.message : "falló"}`);
    } finally {
      setBusy("");
    }
  };

  const compare = () =>
    run("Comparar", async () => {
      const r = await fetch(`/api/lessons?id=${encodeURIComponent(p.lessonId)}&t=${Date.now()}`, { cache: "no-store" });
      if (!r.ok) return p.setDiff("new");
      const pub = ((await r.json()) as { lesson: Lesson }).lesson;
      const d = diffLessons(pub, p.lesson);
      p.setDiff(d.added.length + d.removed.length + d.changed.length + d.meta.length ? d : "same");
    });
  const history = () =>
    run("Historial", async () => {
      const j = (await (await fetch(`/api/studio/versions?id=${encodeURIComponent(p.lessonId)}`, { headers: h })).json()) as { versions?: { id: number; published: boolean; created_at: string }[]; error?: string };
      if (j.error) p.setMsg(`Historial: ${j.error} (¿has vuelto a ejecutar supabase/schema.sql?)`);
      p.setVersions(j.versions || []);
    });
  const restore = (id: number) =>
    run("Restaurar", async () => {
      if (!window.confirm("¿Restaurar esta versión como borrador? La actual queda en el historial.")) return;
      const j = (await (await fetch("/api/studio/versions", { method: "POST", headers: { ...h, "content-type": "application/json" }, body: JSON.stringify({ version: id }) })).json()) as { lesson?: Lesson; error?: string };
      if (j.lesson) {
        p.onRestore(j.lesson);
        p.setMsg("Restaurada como borrador. Publícala cuando esté lista.");
      } else p.setMsg(`No se restauró: ${j.error}`);
    });
  const cleanup = () =>
    run("Limpiar", async () => {
      if (!window.confirm(`Borrar ${p.orphans.length} grabación(es) de líneas que ya no existen y las tomas antiguas sin usar. No se puede deshacer. ¿Seguir?`)) return;
      const j = (await (await fetch("/api/studio/cleanup", { method: "POST", headers: { ...h, "content-type": "application/json" }, body: JSON.stringify({ lessonId: p.lessonId, orphans: p.orphans }) })).json()) as { files?: number; lines?: number; error?: string };
      if (j.error) return p.setMsg(`No se limpió: ${j.error}`);
      const keep = { ...p.stems };
      for (const id of p.orphans) delete keep[id];
      p.onStems(keep);
      p.setMsg(`Limpio: ${j.lines} línea(s) sobrantes y ${j.files} archivo(s) sin usar.`);
    });
  const loudness = () =>
    run("Volumen", async () => {
      const ids = Object.keys(p.stems);
      const levels: { id: string; rmsDb: number }[] = [];
      for (const id of ids) {
        try {
          levels.push({ id, rmsDb: (await measureStem(p.stems[id]!)).rmsDb });
        } catch {
          /* a file this browser can't decode: skipped */
        }
      }
      p.setReport({ ...loudnessOutliers(levels), n: levels.length });
    });
  const exportZip = () =>
    run("ZIP", async () => {
      const enc = new TextEncoder();
      const files = [{ name: `${p.lessonId}/lesson.json`, data: enc.encode(JSON.stringify(p.lesson, null, 2)) }];
      for (const [id, url] of Object.entries(p.stems)) {
        const r = await fetch(url);
        if (!r.ok) continue;
        const ext = url.split("?")[0]!.split(".").pop() || "wav";
        files.push({ name: `${p.lessonId}/stems/${id}.${ext}`, data: new Uint8Array(await r.arrayBuffer()) });
      }
      const z = zip(files);
      download(`${p.lessonId}.zip`, z.buffer.slice(z.byteOffset, z.byteOffset + z.byteLength) as ArrayBuffer, "application/zip");
    });
  const exportAll = () =>
    run("Exportar todo", async () => {
      const out: Lesson[] = [];
      for (const l of ALL_LESSONS) {
        const r = await fetch(`/api/lessons?id=${encodeURIComponent(l.id)}`);
        out.push(r.ok ? ((await r.json()) as { lesson: Lesson }).lesson : l);
      }
      download(`loopdeck-lessons-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(out, null, 2), "application/json");
    });
  const variants = () =>
    run("Variantes", async () => {
      const s = p.prompts.find((x) => x.id === promptId);
      if (!s) return;
      const have = [s.mistake?.said, ...(s.mistakes || []).map((m) => m.said)].filter((x): x is string => !!x);
      const j = (await (await fetch("/api/studio/variants", { method: "POST", headers: { ...h, "content-type": "application/json" }, body: JSON.stringify({ answer: s.answers[0]?.text, es: s.es, tags: s.tags, have }) })).json()) as { mistakes?: Mistake[]; error?: string };
      if (j.error) p.setMsg(`Variantes: ${j.error}`);
      setIdeas(j.mistakes || []);
    });
  const addIdea = (m: Mistake) => {
    const next: Lesson = { ...p.lesson, segments: p.lesson.segments.map((x) => (x.kind === "prompt" && x.id === promptId ? { ...x, mistakes: [...(x.mistakes || []), m] } : x)) };
    p.onEdit(next);
    setIdeas((xs) => xs.filter((x) => x !== m));
  };
  const makeGuest = () =>
    run("Enlace", async () => {
      const j = (await (await fetch("/api/studio/guest", { method: "POST", headers: { ...h, "content-type": "application/json" }, body: JSON.stringify({ lessonId: p.lessonId, voice, days: 7 }) })).json()) as { path?: string; error?: string };
      if (j.path) {
        const url = `${location.origin}${j.path}`;
        setGuest(url);
        void navigator.clipboard?.writeText(url).catch(() => undefined);
      } else p.setMsg(`Enlace: ${j.error}`);
    });

  const d = p.diff;
  return (
    <section className="card">
      <h3>Herramientas</h3>
      {p.msg && <p className="flag">{p.msg}</p>}
      <div className="row">
        <button className="btn ghost" disabled={!!busy} onClick={() => void compare()}>
          Comparar con la publicada
        </button>
        <button className="btn ghost" disabled={!!busy} onClick={() => void history()}>
          Historial
        </button>
        <button className="btn ghost" disabled={!!busy || !Object.keys(p.stems).length} onClick={() => void loudness()}>
          Informe de volumen
        </button>
        <button className="btn ghost" disabled={!!busy || !p.orphans.length} onClick={() => void cleanup()}>
          Limpiar grabaciones sobrantes ({p.orphans.length})
        </button>
        <button className="btn ghost" disabled={!!busy} onClick={() => void exportZip()}>
          Exportar ZIP (guion + audio)
        </button>
        <button className="btn ghost" disabled={!!busy} onClick={() => void exportAll()}>
          Exportar todas las lecciones (JSON)
        </button>
      </div>
      {busy && <p className="note">{busy}…</p>}
      {d === "same" && <p className="note">Igual que la versión publicada.</p>}
      {d === "new" && <p className="note">Todavía no hay versión publicada de esta lección.</p>}
      {d && typeof d === "object" && (
        <div className="note">
          {d.meta.length > 0 && <div>Datos cambiados: {d.meta.join(", ")}</div>}
          {d.added.length > 0 && <div style={{ color: "var(--ok)" }}>+ Nuevos: {d.added.join(", ")}</div>}
          {d.removed.length > 0 && <div style={{ color: "var(--bad)" }}>− Quitados: {d.removed.join(", ")}</div>}
          {d.changed.length > 0 && <div style={{ color: "var(--near)" }}>~ Cambiados: {d.changed.join(", ")}</div>}
        </div>
      )}
      {p.versions && (
        <div>
          {!p.versions.length && <p className="note">Sin versiones guardadas todavía.</p>}
          {p.versions.map((v) => (
            <div key={v.id} className="seg">
              <div>
                {new Date(v.created_at).toLocaleString("es")} {v.published ? "· publicada" : "· borrador"}
              </div>
              <button className="btn ghost" disabled={!!busy} onClick={() => void restore(v.id)}>
                Restaurar
              </button>
            </div>
          ))}
        </div>
      )}
      {p.report && (
        <div className="note">
          {p.report.n} grabaciones · nivel habitual {p.report.median} dBFS.{" "}
          {p.report.off.length ? (
            <>
              Se salen más de 3 dB:{" "}
              {p.report.off.map((o) => (
                <span key={o.id}>
                  {o.id} ({o.by > 0 ? "+" : ""}
                  {o.by} dB){" "}
                </span>
              ))}
            </>
          ) : (
            "Todas igualadas."
          )}
        </div>
      )}

      <h4>Más errores para Diego (IA)</h4>
      <div className="row">
        <select value={promptId} onChange={(e) => (setPromptId(e.target.value), setIdeas([]))}>
          <option value="">Elige una pregunta…</option>
          {p.prompts.map((x) => (
            <option key={x.id} value={x.id}>
              {x.id} · {x.answers[0]?.text}
            </option>
          ))}
        </select>
        <button className="btn ghost" disabled={!promptId || !!busy} onClick={() => void variants()}>
          ✨ Proponer 3
        </button>
      </div>
      {ideas.map((m) => (
        <div key={m.said} className="seg">
          <div>
            <div>Diego: «{m.said}»</div>
            <small className="note">
              {m.fix}
              {m.tag ? ` · ${m.tag}` : ""}
            </small>
          </div>
          <button className="btn ghost" onClick={() => addIdea(m)}>
            Añadir
          </button>
        </div>
      ))}

      <h4>Enlace para un actor de voz</h4>
      <p className="note">Graba solo las líneas de una voz en esta lección, durante 7 días, sin PIN. Cambiar el PIN anula todos los enlaces.</p>
      <div className="row">
        <select value={voice} onChange={(e) => setVoice(e.target.value)}>
          {Object.entries(WHO).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
        <button className="btn ghost" disabled={!!busy} onClick={() => void makeGuest()}>
          Crear enlace
        </button>
      </div>
      {guest && (
        <p className="note">
          Copiado: <code style={{ wordBreak: "break-all" }}>{guest}</code>
        </p>
      )}
    </section>
  );
}
