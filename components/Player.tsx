"use client";
/**
 * The lesson player: eyes-free, earphones in, phone in a pocket. It plays the timeline segment by segment, opens the mic
 * after each Spanish prompt (a chime says when), scores the answer on the phone, plays the model answer, and says one
 * thing back. The lock screen's play, pause, next and back control it. Everything on screen is optional to look at.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import type { Attempt, Lesson, PromptSegment, Segment, StreetSegment, Tag } from "@/lib/types";
import { beat, chime, envelopeOfUrl, playStem, setBed, speak, wait } from "@/lib/audio";
import { canRecognise, listen } from "@/lib/listen";
import { SELF_GRADE, envelopeMatch, envelopeOf, hasKeys, scoreAttempt, spokenFeedback, weakestSounds } from "@/lib/score";
import { contour, movement, shape } from "@/lib/pitch";
import { dueNow, passed, remember } from "@/lib/recall";
import { DEFAULTS, PAUSE_X, deviceId, loadAttempts, loadSettings, saveAttempt, saveSettings, type Settings } from "@/lib/store";
import ScoreCard from "./ScoreCard";

type Stems = Record<string, string>;
// A second of silence, looped while a lesson plays, so the phone keeps the lock-screen controls (Media Session).
const SILENCE = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";

const TAG_ES: Record<Tag, string> = {
  schwa: "la vocal relajada (schwa)",
  gonna: "gonna",
  wanna: "wanna",
  "glottal-t": "la t de Londres",
  "silent-h": "la h",
  "e-before-s": "la s sin e delante",
  "final-s": "la -s final",
  "final-consonant": "las consonantes finales",
  th: "la th",
  linking: "unir las palabras",
  stress: "el acento de la frase",
  "dark-l": "la l oscura",
  diphthong: "los diptongos",
  age: "la edad (I'm 25)",
  cognate: "las palabras parecidas",
};

export default function Player({ lesson, stems }: { lesson: Lesson; stems: Stems }) {
  const [s, setS] = useState<Settings>(DEFAULTS);
  const [i, setI] = useState(0);
  const [status, setStatus] = useState<"idle" | "playing" | "paused" | "done">("idle");
  const [line, setLine] = useState<{ es?: string; en?: string; who?: string } | null>(null);
  const [listening, setListening] = useState(false);
  const [last, setLast] = useState<(Attempt & { take?: string | null; model?: string | null }) | null>(null);
  const [drill, setDrill] = useState<Tag | null>(null);
  // An answer the browser couldn't hear the words of: the learner grades it themselves (Phase 1 fallback).
  const [self, setSelf] = useState<{ p: PromptSegment; take: string | null } | null>(null);
  const ctrl = useRef<AbortController | null>(null);
  const silence = useRef<HTMLAudioElement | null>(null);
  const idx = useRef(0);
  const run = useRef<(from: number, list?: Segment[]) => Promise<void>>(async () => {});

  // Read on the phone after it loads, so the server's page and the phone's agree (no flash of the wrong note).
  const [recognises, setRecognises] = useState(true);
  useEffect(() => {
    setS(loadSettings());
    setRecognises(canRecognise());
  }, []);
  const update = (p: Partial<Settings>) => {
    const n = { ...s, ...p };
    setS(n);
    saveSettings(n);
    if (p.bed && status === "playing") setBed(p.bed);
  };

  const sayLine = useCallback(
    async (seg: { id: string; text: string; lang: "en" | "es"; voice: "guide" | "a" | "b" }, signal: AbortSignal, rate: number = s.speed) => {
      setLine(seg.lang === "es" ? { es: seg.text, who: seg.voice } : { en: seg.text, who: seg.voice });
      const stem = stems[seg.id];
      if (stem) await playStem(stem, { rate, signal });
      else await speak(seg.text, { lang: seg.lang, voice: seg.voice, flavour: s.flavour, rate, signal });
      await wait(250, signal);
    },
    [s.flavour, s.speed, stems],
  );

  type Scored = Attempt & { take?: string | null; model?: string | null };
  /**
   * Listen to one answer and score it. Null when nothing could be scored: no mic, or a browser that can't recognise
   * speech, in which case the self-grade buttons appear for this answer (the learner taps how it went).
   */
  const hear = useCallback(
    async (p: Pick<PromptSegment, "id" | "answers" | "tags" | "think">, signal: AbortSignal, modelId: string): Promise<Scored | null> => {
      const thinkMs = (p.think ?? 3.5) * PAUSE_X[s.pause] * 1000;
      const asPrompt: PromptSegment = { id: p.id, kind: "prompt", es: "", answers: p.answers, tags: p.tags, think: p.think };
      if (!s.autoListen || typeof navigator === "undefined" || !navigator.mediaDevices) {
        await wait(thinkMs, signal);
        return null;
      }
      setListening(true);
      try {
        const h = await listen({ ms: thinkMs + 2500, signal, keepAudio: s.keepTake });
        setListening(false);
        const take = envelopeOf(h.samples, h.rate);
        let rhythm: number | null = null;
        let modelShape: (number | null)[] | null = null;
        const model = stems[modelId];
        if (model) {
          const m = await envelopeOfUrl(model);
          if (m) {
            rhythm = envelopeMatch(envelopeOf(m.samples, m.rate).env, take.env);
            modelShape = shape(contour(m.samples, m.rate));
          }
        }
        if (!h.recognised || !h.text.trim()) {
          setSelf({ p: asPrompt, take: h.blob ? URL.createObjectURL(h.blob) : null });
          return null;
        }
        const takeShape = shape(h.pitch);
        const a: Scored = {
          ...scoreAttempt({ lessonId: lesson.id, prompt: asPrompt, heard: h.text, ms: take.voicedMs || h.ms, pauses: take.pauses, rhythm }),
          pitch: { take: takeShape, model: modelShape, movement: movement(takeShape) },
          take: h.blob ? URL.createObjectURL(h.blob) : null,
          model: model || null,
        };
        saveAttempt({ ...a, tags: p.tags });
        if (a.scores.overall < 75) remember(lesson.id, asPrompt);
        else passed(p.id);
        setLast(a);
        setSelf(null);
        if (s.share)
          void fetch("/api/attempts", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ device: deviceId(), lessonId: lesson.id, segmentId: p.id, scores: a.scores, timing: a.timing, flags: a.flags }) }).catch(() => {});
        return a;
      } catch (e) {
        setListening(false);
        if ((e as Error).name === "AbortError") throw e;
        // No mic (refused or none): the thinking pause instead, and the self-grade for this one.
        setSelf({ p: asPrompt, take: null });
        await wait(thinkMs, signal);
        return null;
      }
    },
    [lesson.id, s, stems],
  );

  const prompt = useCallback(
    async (p: PromptSegment, signal: AbortSignal) => {
      const es = p.variants?.[s.flavour] || p.es;
      await sayLine({ id: `${p.id}.q`, text: es, lang: "es", voice: "guide" }, signal);
      chime();
      const attempt = await hear(p, signal, p.id);
      // Diego's mistake, and the Guide's correction.
      if (p.mistake) {
        await sayLine({ id: `${p.id}.b`, text: p.mistake.said, lang: "en", voice: "b" }, signal);
        await sayLine({ id: `${p.id}.fix`, text: p.mistake.fix, lang: "es", voice: "guide" }, signal);
      }
      // The model answer, then the London form if there is one.
      const clear = p.answers.find((a) => !a.street) || p.answers[0]!;
      const street = p.answers.find((a) => a.street);
      await sayLine({ id: p.id, text: clear.text, lang: "en", voice: "a" }, signal);
      if (street) {
        await sayLine({ id: `${p.id}.lon.es`, text: "Y en Londres:", lang: "es", voice: "guide" }, signal);
        await sayLine({ id: `${p.id}.lon`, text: street.text, lang: "en", voice: "a" }, signal);
      }
      if (attempt) {
        const fb = spokenFeedback(attempt);
        await sayLine({ id: "feedback", text: fb.en, lang: "en", voice: "guide" }, signal, 1.05);
      }
    },
    [hear, s.flavour, sayLine],
  );

  /** A street turn: the Londoner speaks, the learner answers in their own words, and it branches. */
  const street = useCallback(
    async (g: StreetSegment, signal: AbortSignal) => {
      await sayLine({ id: g.id, text: g.line, lang: "en", voice: "local" }, signal, Math.max(1, s.speed));
      await sayLine({ id: `${g.id}.hint`, text: g.hintEs, lang: "es", voice: "guide" }, signal, 1.1);
      chime();
      const first = await hear(g, signal, `${g.id}.good`);
      const ok = !first || (first.scores.overall >= 70 && hasKeys(first.heard, g.keys));
      if (!ok) {
        await sayLine({ id: `${g.id}.retry`, text: g.retry, lang: "en", voice: "local" }, signal);
        chime();
        await hear({ ...g, id: `${g.id}.2` }, signal, `${g.id}.good`);
      }
      await sayLine({ id: `${g.id}.good`, text: g.good, lang: "en", voice: "local" }, signal);
    },
    [hear, s.speed, sayLine],
  );

  const play = useCallback(
    async (seg: Segment, signal: AbortSignal) => {
      switch (seg.kind) {
        case "say":
          return sayLine({ id: seg.id, text: (seg.lang === "es" && seg.variants?.[s.flavour]) || seg.text, lang: seg.lang, voice: seg.voice }, signal);
        case "prompt":
          return prompt(seg, signal);
        case "street":
          return street(seg, signal);
        case "rhythm": {
          await sayLine({ id: `${seg.id}.intro`, text: "Ahora con ritmo. Las sílabas fuertes caen en el golpe. Escucha primero.", lang: "es", voice: "guide" }, signal);
          const plain = seg.chunk.toLowerCase();
          setLine({ en: seg.chunk, who: "guide" });
          const strong = [0, 2];
          await beat({ bpm: seg.bpm, beats: 4, strong, signal });
          await sayLine({ id: seg.id, text: plain, lang: "en", voice: "a" }, signal, 0.95);
          await sayLine({ id: `${seg.id}.you`, text: "Tú. Cuatro golpes y entras.", lang: "es", voice: "guide" }, signal);
          await beat({ bpm: seg.bpm, beats: 12, strong, signal });
          return;
        }
        case "xray":
          await sayLine({ id: `${seg.id}.fast`, text: seg.full, lang: "en", voice: "a" }, signal, 1.15);
          await sayLine({ id: `${seg.id}.intro`, text: "Rayos X. Más despacio: así se juntan las palabras.", lang: "es", voice: "guide" }, signal);
          for (const [k, part] of seg.slow.split(/\s*–\s*/).entries()) {
            setLine({ en: seg.fast, es: seg.es });
            await sayLine({ id: `${seg.id}.slow${k}`, text: part, lang: "en", voice: "a" }, signal, 0.8);
            await wait(300, signal);
          }
          await sayLine({ id: `${seg.id}.means`, text: `Quiere decir: ${seg.es}`, lang: "es", voice: "guide" }, signal);
          await sayLine({ id: `${seg.id}.fast`, text: seg.full, lang: "en", voice: "a" }, signal, 1.15);
          return;
        case "recall": {
          const due = dueNow(seg.count);
          if (!due.length) return;
          await sayLine({ id: "recall.intro", text: "Repaso rápido de lo que más te costó.", lang: "es", voice: "guide" }, signal);
          for (const d of due) await prompt(d.prompt, signal);
          return;
        }
      }
    },
    [prompt, street, s.flavour, sayLine],
  );

  run.current = async (from: number, list = lesson.segments) => {
    ctrl.current?.abort();
    const c = new AbortController();
    ctrl.current = c;
    setStatus("playing");
    setBed(s.bed);
    if (!silence.current) {
      silence.current = new Audio(SILENCE);
      silence.current.loop = true;
    }
    void silence.current.play().catch(() => {});
    try {
      for (let k = from; k < list.length; k++) {
        idx.current = k;
        setI(k);
        await play(list[k]!, c.signal);
      }
      setStatus("done");
      setBed("studio");
      silence.current.pause();
      setLine(null);
    } catch (e) {
      if ((e as Error).name !== "AbortError") throw e;
    }
  };

  const pause = () => {
    ctrl.current?.abort();
    setStatus("paused");
    setListening(false);
    setBed("studio");
    silence.current?.pause();
  };

  // The lock screen and earphone buttons.
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({ title: lesson.title, artist: "Loop Deck · London English", album: `Módulo ${lesson.module}` });
    navigator.mediaSession.setActionHandler("play", () => void run.current(idx.current));
    navigator.mediaSession.setActionHandler("pause", pause);
    navigator.mediaSession.setActionHandler("nexttrack", () => void run.current(Math.min(lesson.segments.length - 1, idx.current + 1)));
    navigator.mediaSession.setActionHandler("previoustrack", () => void run.current(Math.max(0, idx.current - 1)));
    navigator.mediaSession.playbackState = status === "playing" ? "playing" : "paused";
  });

  useEffect(() => () => ctrl.current?.abort(), []);

  const weakest = status === "done" ? weakestSounds(loadAttempts().filter((a) => a.lessonId === lesson.id)) : [];
  const drillList = (t: Tag): Segment[] => lesson.segments.filter((x): x is PromptSegment => x.kind === "prompt" && x.tags.includes(t)).slice(0, 5);
  const pct = Math.round((i / Math.max(1, lesson.segments.length - 1)) * 100);

  return (
    <div className="player">
      <div className="now">
        <div className="bar">
          <div style={{ width: `${status === "done" ? 100 : pct}%` }} />
        </div>
        <button className={`big ${status === "playing" ? "on" : ""}`} onClick={() => (status === "playing" ? pause() : void run.current(status === "done" ? 0 : idx.current))} aria-label={status === "playing" ? "Pausa" : "Reproducir"}>
          {status === "playing" ? "❚❚" : "▶"}
        </button>
        <p className="state">
          {listening ? "🎙️ Te escucho…" : status === "playing" ? "Escuchando · puedes bloquear el móvil" : status === "paused" ? "En pausa" : status === "done" ? "¡Lección terminada!" : "Pulsa play, ponte los auriculares y guarda el móvil"}
        </p>
        {!recognises && s.autoListen && <p className="note">Este navegador no reconoce la voz: tendrás el ritmo y las pausas, pero no la comprobación de palabras. Prueba Chrome o Safari.</p>}
        {s.showText && line && (
          <div className="glance">
            {line.es && <p className="es">{line.es}</p>}
            {line.en && <p className="en">{line.en}</p>}
          </div>
        )}
      </div>

      {self && (
        <section className="card">
          <h3>¿Cómo te salió?</h3>
          <p className="note">Este navegador no puede comprobar las palabras. Escucha el modelo y dinos tú qué tal: lo que marques como “otra vez” vuelve en el repaso.</p>
          <div className="row">
            {self.take && (
              <button className="btn ghost" onClick={() => void new Audio(self.take!).play()}>
                ▶ Mi versión
              </button>
            )}
            {(
              [
                ["nailed", "Lo clavé"],
                ["almost", "Casi"],
                ["again", "Otra vez"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                className={k === "nailed" ? "btn" : "btn ghost"}
                onClick={() => {
                  const v = SELF_GRADE[k];
                  saveAttempt({
                    lessonId: lesson.id,
                    segmentId: self.p.id,
                    at: new Date().toISOString(),
                    target: self.p.answers[0]!.text,
                    heard: "",
                    matched: null,
                    street: false,
                    scores: { accuracy: v, completeness: v, flow: v, rhythm: null, overall: v },
                    timing: { ms: 0, wordsPerSec: 0, pauses: 0 },
                    flags: [],
                    words: [],
                    engine: "self",
                    tags: self.p.tags,
                  });
                  if (k === "again") remember(lesson.id, self.p);
                  else passed(self.p.id);
                  setSelf(null);
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </section>
      )}

      {last && <ScoreCard a={last} lessonTitle={lesson.title} />}

      {status === "done" && (
        <section className="card">
          <h3>Tu entrenamiento de 60 segundos</h3>
          {weakest.length ? (
            <>
              <p>Lo que más te cuesta hoy: {weakest.map((w) => TAG_ES[w.tag]).join(", ")}.</p>
              <div className="row">
                {weakest.map((w) => (
                  <button key={w.tag} className="btn" disabled={!drillList(w.tag).length} onClick={() => (setDrill(w.tag), void run.current(0, drillList(w.tag)))}>
                    Practicar {TAG_ES[w.tag]}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <p>Nada flojo hoy. Mañana repasamos dentro del audio.</p>
          )}
          {drill && <p className="note">Repitiendo las frases con {TAG_ES[drill]}.</p>}
        </section>
      )}

      <details className="card settings">
        <summary>Ajustes</summary>
        <label>
          Tu español
          <select value={s.flavour} onChange={(e) => update({ flavour: e.target.value as Settings["flavour"] })}>
            <option value="neutral">Latinoamericano neutro</option>
            <option value="rioplatense">Rioplatense (vos)</option>
            <option value="andean">Colombia / Andes</option>
            <option value="caribbean">Caribe / Venezuela</option>
            <option value="spain">España</option>
          </select>
        </label>
        <label>
          Tiempo para pensar
          <select value={s.pause} onChange={(e) => update({ pause: e.target.value as Settings["pause"] })}>
            <option value="short">Corto</option>
            <option value="normal">Normal</option>
            <option value="long">Largo</option>
          </select>
        </label>
        <label>
          Velocidad
          <select value={s.speed} onChange={(e) => update({ speed: Number(e.target.value) as Settings["speed"] })}>
            <option value={0.85}>0.85× despacio</option>
            <option value={1}>1× natural</option>
            <option value={1.15}>1.15× calle</option>
          </select>
        </label>
        <label>
          Fondo
          <select value={s.bed} onChange={(e) => update({ bed: e.target.value as Settings["bed"] })}>
            <option value="studio">Estudio (silencio)</option>
            <option value="cafe">Café / pub</option>
            <option value="tube">Andén del metro</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" checked={s.autoListen} onChange={(e) => update({ autoListen: e.target.checked })} /> Escuchar mi respuesta y darme la nota
        </label>
        <label className="check">
          <input type="checkbox" checked={s.showText} onChange={(e) => update({ showText: e.target.checked })} /> Mostrar el texto (por defecto, solo audio)
        </label>
        <label className="check">
          <input type="checkbox" checked={s.keepTake} onChange={(e) => update({ keepTake: e.target.checked })} /> Guardar mi última respuesta para escucharla (solo en este móvil)
        </label>
        <label className="check">
          <input type="checkbox" checked={s.share} onChange={(e) => update({ share: e.target.checked })} /> Compartir mis notas (sin audio ni nombre) para mejorar el curso
        </label>
      </details>
    </div>
  );
}
