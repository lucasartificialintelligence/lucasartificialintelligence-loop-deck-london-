"use client";
/**
 * The lesson player: eyes-free, earphones in, phone in a pocket. It plays the timeline segment by segment, opens the mic
 * after each Spanish prompt (a chime says when), scores the answer on the phone, plays the model answer, and says one
 * thing back. The lock screen's play, pause, next and back control it. Everything on screen is optional to look at.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import type { Attempt, DecodeSegment, Lesson, PromptSegment, RhythmSegment, Segment, StreetSegment, Tag, Voice } from "@/lib/types";
import { beat, chime, duckBed, envelopeOfUrl, playStem, setBed, speak, wait } from "@/lib/audio";
import { audioSession, canRecognise, listen, releaseMic } from "@/lib/listen";
import { SELF_GRADE, envelopeMatch, envelopeOf, hasKeys, scoreAttempt, spokenFeedback, weakestSounds, words } from "@/lib/score";
import { contour, movement, shape, tuneOf, tuneTip } from "@/lib/pitch";
import { beatFeedback, beatScore, stressContrast, stressedWords } from "@/lib/rhythm";
import { pillars } from "@/lib/pillars";
import { PLACEMENT_ID, checkpoint, placement } from "@/lib/placement";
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
  tense: "los tiempos (I did / I've done)",
  polite: "pedir con educación",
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
  // The open thinking pause or speaking window: the earphones' "next" button closes it early (I'm ready).
  const ready = useRef<AbortController | null>(null);
  const lastBack = useRef(0);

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
    async (seg: { id: string; text: string; lang: "en" | "es"; voice: Voice }, signal: AbortSignal, rate: number = s.speed) => {
      setLine(seg.lang === "es" ? { es: seg.text, who: seg.voice } : { en: seg.text, who: seg.voice });
      const stem = stems[seg.id];
      if (stem) await playStem(stem, { rate, signal });
      else await speak(seg.text, { lang: seg.lang, voice: seg.voice, flavour: s.flavour, rate, signal });
      await wait(250, signal);
    },
    [s.flavour, s.speed, stems],
  );

  type Scored = Attempt & { take?: string | null; model?: string | null };
  type Kind = NonNullable<Attempt["kind"]>;
  /** What hearing an answer came to: a scored attempt; null (nothing to score, or the self-grade card is up); or
   * "again" (the learner asked for the prompt again, or said nothing at all), which is never held against them. */
  type Heard = Scored | null | "again";
  const AGAIN = /^(again|repeat|one more time|sorry|pardon|what|otra vez|repite|rep[ií]telo|de nuevo|otra)\b/i;

  /** The thinking pause, which the earphones' "next" button ends early (I'm ready). */
  const think = (ms: number, signal: AbortSignal) =>
    new Promise<void>((res, rej) => {
      const r = new AbortController();
      ready.current = r;
      const t = setTimeout(done, ms);
      function done() {
        clearTimeout(t);
        ready.current = null;
        res();
      }
      r.signal.addEventListener("abort", done, { once: true });
      if (signal.aborted) return rej(new DOMException("stopped", "AbortError"));
      signal.addEventListener("abort", () => (clearTimeout(t), rej(new DOMException("stopped", "AbortError"))), { once: true });
    });

  /**
   * Listen to one answer and score it. "again" when the learner asks for the prompt again or says nothing; null when
   * nothing could be scored (no mic, or a browser that can't recognise speech: the self-grade buttons appear).
   */
  const hear = useCallback(
    async (p: Pick<PromptSegment, "id" | "answers" | "tags" | "think" | "tune">, signal: AbortSignal, modelId: string, kind: Kind = "prompt", queueAs?: PromptSegment): Promise<Heard> => {
      const thinkMs = (p.think ?? 3.5) * PAUSE_X[s.pause] * 1000;
      const asPrompt: PromptSegment = { id: p.id, kind: "prompt", es: "", answers: p.answers, tags: p.tags, think: p.think };
      if (!s.autoListen || typeof navigator === "undefined" || !navigator.mediaDevices) {
        await think(thinkMs, signal);
        return null;
      }
      setListening(true);
      duckBed(true);
      const r = new AbortController();
      ready.current = r;
      try {
        const h = await listen({ ms: thinkMs + 2500, signal, keepAudio: s.keepTake, done: r.signal });
        setListening(false);
        duckBed(false);
        ready.current = null;
        // Nothing said (fewer than 0.2 s of voice), or "otra vez": ask again, no score, nothing queued.
        const said = h.text.trim();
        if (h.voiced < 10 || (said && words(said).length <= 3 && AGAIN.test(said))) return "again";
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
        if (!h.recognised || !said) {
          setSelf({ p: asPrompt, take: h.blob ? URL.createObjectURL(h.blob) : null });
          return null;
        }
        const takeShape = shape(h.pitch);
        const heardTune = tuneOf(takeShape);
        const base = scoreAttempt({ lessonId: lesson.id, prompt: asPrompt, heard: said, ms: take.voicedMs || h.ms, pauses: take.pauses, rhythm });
        const mv = movement(takeShape);
        const a: Scored = {
          ...base,
          kind,
          pitch: { take: takeShape, model: modelShape, movement: mv },
          tune: { heard: heardTune, wanted: p.tune ?? null },
          pillars: pillars(base, { contrast: stressContrast(h.levels), heardTune, wanted: p.tune ?? null, movement: mv }),
          take: h.blob ? URL.createObjectURL(h.blob) : null,
          model: model || null,
        };
        saveAttempt({ ...a, tags: p.tags });
        // A recall twist moves the original phrase through the queue, not the twist.
        if (kind !== "decode" && kind !== "rhythm") {
          if (a.scores.overall < 75) remember(lesson.id, queueAs ?? asPrompt);
          else passed((queueAs ?? asPrompt).id);
        }
        setLast(a);
        setSelf(null);
        if (s.share)
          void fetch("/api/attempts", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ device: deviceId(), lessonId: lesson.id, segmentId: p.id, scores: a.scores, timing: a.timing, flags: a.flags }) }).catch(() => {});
        return a;
      } catch (e) {
        setListening(false);
        duckBed(false);
        ready.current = null;
        if ((e as Error).name === "AbortError") throw e;
        // No mic (refused or none): the thinking pause instead, and the self-grade for this one.
        setSelf({ p: asPrompt, take: null });
        await think(thinkMs, signal);
        return null;
      }
    },
    [lesson.id, s, stems],
  );

  /** Ask, chime, hear; and once, if the learner asks again or stays silent, ask again. */
  const ask = useCallback(
    async (p: Pick<PromptSegment, "id" | "answers" | "tags" | "think" | "tune"> & { es: string }, signal: AbortSignal, modelId: string, kind: Kind = "prompt", queueAs?: PromptSegment): Promise<Scored | null> => {
      await sayLine({ id: `${p.id}.q`, text: p.es, lang: "es", voice: "guide" }, signal);
      chime();
      let got = await hear(p, signal, modelId, kind, queueAs);
      if (got === "again") {
        await sayLine({ id: "again", text: "Otra vez:", lang: "es", voice: "guide" }, signal);
        await sayLine({ id: `${p.id}.q`, text: p.es, lang: "es", voice: "guide" }, signal);
        chime();
        got = await hear(p, signal, modelId, kind, queueAs);
      }
      return got === "again" ? null : got;
    },
    [hear, sayLine],
  );

  const feedback = useCallback(
    async (a: Scored | null, signal: AbortSignal) => {
      if (!a) return;
      const fb = spokenFeedback(a);
      await sayLine({ id: "feedback", text: fb.en, lang: "en", voice: "guide" }, signal, 1.05);
      const t = tuneTip(a.tune?.heard ?? null, a.tune?.wanted);
      if (t && a.scores.overall >= 60) await sayLine({ id: "tune", text: t.en, lang: "en", voice: "guide" }, signal, 1.05);
    },
    [sayLine],
  );

  const prompt = useCallback(
    async (p: PromptSegment, signal: AbortSignal, queueAs?: PromptSegment) => {
      const es = p.variants?.[s.flavour] || p.es;
      const attempt = await ask({ ...p, es }, signal, p.id, "prompt", queueAs);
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
      await feedback(attempt, signal);
      // Grow the sentence: the same idea, longer, one step at a time.
      if (p.grow?.length) {
        await sayLine({ id: "grow.intro", text: "Ahora la hacemos crecer.", lang: "es", voice: "guide" }, signal);
        for (const [k, g] of p.grow.entries()) {
          const id = `${p.id}.g${k + 1}`;
          const a = await ask({ id, es: g.es, answers: g.answers, tags: p.tags, think: (p.think ?? 3.5) + k * 0.7 }, signal, id);
          await sayLine({ id, text: g.answers[0]!.text, lang: "en", voice: "a" }, signal);
          const lon = g.answers.find((x) => x.street);
          if (lon) await sayLine({ id: `${id}.lon`, text: lon.text, lang: "en", voice: "a" }, signal);
          if (a && a.scores.overall < 60) await feedback(a, signal);
        }
      }
    },
    [ask, feedback, s.flavour, sayLine],
  );

  /** A street turn: the Londoner speaks, the learner answers in their own words, and it branches. */
  const street = useCallback(
    async (g: StreetSegment, signal: AbortSignal) => {
      await sayLine({ id: g.id, text: g.line, lang: "en", voice: "local" }, signal, Math.max(1, s.speed));
      await sayLine({ id: `${g.id}.hint`, text: g.hintEs, lang: "es", voice: "guide" }, signal, 1.1);
      chime();
      let first = await hear(g, signal, `${g.id}.good`, "street");
      if (first === "again") {
        await sayLine({ id: g.id, text: g.line, lang: "en", voice: "local" }, signal, 1);
        chime();
        first = await hear(g, signal, `${g.id}.good`, "street");
      }
      const got = first === "again" ? null : first;
      const ok = first !== "again" && (!got || (got.scores.overall >= 70 && hasKeys(got.heard, g.keys)));
      if (!ok) {
        await sayLine({ id: `${g.id}.retry`, text: g.retry, lang: "en", voice: "local" }, signal);
        chime();
        await hear({ ...g, id: `${g.id}.2` }, signal, `${g.id}.good`, "street-retry");
      }
      await sayLine({ id: `${g.id}.good`, text: g.good, lang: "en", voice: "local" }, signal);
    },
    [hear, s.speed, sayLine],
  );

  /** What did the Londoner just say? A fast line, the learner says it in plain English, then the answer and its meaning. */
  const decode = useCallback(
    async (d: DecodeSegment, signal: AbortSignal) => {
      setLine({ en: d.fast });
      // Recorded, the Londoner says it as spelled; with the phone's voice, the plain words at street speed.
      await sayLine({ id: d.id, text: d.answers[0]!.text, lang: "en", voice: "local" }, signal, 1.2);
      await sayLine({ id: "decode.ask", text: "¿Qué ha dicho? Dilo en inglés normal.", lang: "es", voice: "guide" }, signal);
      chime();
      let got = await hear({ id: d.id, answers: d.answers, tags: d.tags, think: 3.5 }, signal, `${d.id}.plain`, "decode");
      if (got === "again") {
        await sayLine({ id: d.id, text: d.answers[0]!.text, lang: "en", voice: "local" }, signal, 1);
        chime();
        got = await hear({ id: d.id, answers: d.answers, tags: d.tags, think: 3.5 }, signal, `${d.id}.plain`, "decode");
      }
      await sayLine({ id: `${d.id}.plain`, text: d.answers[0]!.text, lang: "en", voice: "a" }, signal);
      await sayLine({ id: `${d.id}.es`, text: `Quiere decir: ${d.es}`, lang: "es", voice: "guide" }, signal);
      if (got && got !== "again") await feedback(got, signal);
    },
    [feedback, hear, sayLine],
  );

  /** The rhythm drill: the count-in, then the learner speaks over the beat and the strong syllables are timed. */
  const rhythmDrill = useCallback(
    async (seg: RhythmSegment, signal: AbortSignal) => {
      await sayLine({ id: `${seg.id}.intro`, text: "Ahora con ritmo. Las sílabas fuertes caen en el golpe. Escucha primero.", lang: "es", voice: "guide" }, signal);
      const plain = seg.chunk.toLowerCase();
      setLine({ en: seg.chunk, who: "guide" });
      const strong = [0, 2];
      await beat({ bpm: seg.bpm, beats: 4, strong, signal });
      await sayLine({ id: seg.id, text: plain, lang: "en", voice: "a" }, signal, 0.95);
      await sayLine({ id: `${seg.id}.you`, text: "Tú. Cuatro golpes y entras.", lang: "es", voice: "guide" }, signal);
      let beats: number[] = [];
      const clicks = beat({ bpm: seg.bpm, beats: 12, strong, signal, onTimes: (t) => (beats = t) });
      if (!s.autoListen || typeof navigator === "undefined" || !navigator.mediaDevices) return clicks;
      const ms = (12 * 60000) / seg.bpm + 300;
      let h: Awaited<ReturnType<typeof listen>> | null = null;
      setListening(true);
      try {
        [h] = await Promise.all([listen({ ms, signal, hold: true }), clicks]);
      } catch (e) {
        if ((e as Error).name === "AbortError") throw e;
        await clicks.catch(() => {});
      } finally {
        setListening(false);
      }
      if (!h) return;
      // Only the eight beats after the count-in count.
      const r = beatScore({ levels: h.levels, startMs: h.startedAt, beats: beats.slice(4), fromMs: beats[4], words: stressedWords(seg.chunk) });
      if (r) {
        const base = scoreAttempt({ lessonId: lesson.id, prompt: { id: seg.id, kind: "prompt", es: "", answers: [{ text: plain.replace(/[^a-z' ]/g, "") }], tags: seg.tags }, heard: h.text || plain, ms: h.ms, pauses: 0, rhythm: r.score });
        const a: Scored = { ...base, kind: "rhythm", scores: { ...base.scores, overall: r.score }, pillars: { sound: base.scores.accuracy, connected: base.scores.flow, rhythm: r.score, tune: null } };
        saveAttempt({ ...a, tags: seg.tags });
        setLast(a);
      }
      await sayLine({ id: "beat", text: beatFeedback(r).en, lang: "en", voice: "guide" }, signal, 1.05);
    },
    [lesson.id, s.autoListen, sayLine],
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
        case "decode":
          return decode(seg, signal);
        case "rhythm":
          return rhythmDrill(seg, signal);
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
          // A phrase with a twist comes back as its sibling, so it is built again rather than parroted.
          for (const d of due) {
            const t = d.prompt.twist;
            if (t) await prompt({ id: `${d.prompt.id}.t`, kind: "prompt", es: t.es, answers: t.answers, tags: d.prompt.tags, think: d.prompt.think, tune: d.prompt.tune }, signal, d.prompt);
            else await prompt(d.prompt, signal);
          }
          return;
        }
      }
    },
    [decode, prompt, rhythmDrill, street, s.flavour, sayLine],
  );

  run.current = async (from: number, list = lesson.segments) => {
    ctrl.current?.abort();
    const c = new AbortController();
    ctrl.current = c;
    setStatus("playing");
    setBed(lesson.bed ?? s.bed);
    if (s.autoListen) audioSession("play-and-record");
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
      releaseMic();
      audioSession("playback");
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
    releaseMic();
  };

  // The lock screen and earphone buttons.
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({ title: lesson.title, artist: "Loop Deck · London English", album: `Módulo ${lesson.module}` });
    navigator.mediaSession.setActionHandler("play", () => void run.current(idx.current));
    navigator.mediaSession.setActionHandler("pause", pause);
    // Next (double-tap on most earphones): "I'm ready" while thinking or answering, otherwise the next segment.
    navigator.mediaSession.setActionHandler("nexttrack", () => {
      if (ready.current) ready.current.abort();
      else void run.current(Math.min(lesson.segments.length - 1, idx.current + 1));
    });
    // Back (triple-tap): this segment again from the start, prompt included; twice within 4 seconds, the one before.
    navigator.mediaSession.setActionHandler("previoustrack", () => {
      const now = Date.now();
      const twice = now - lastBack.current < 4000;
      lastBack.current = now;
      void run.current(twice ? Math.max(0, idx.current - 1) : idx.current);
    });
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
        {status === "playing" && s.autoListen && <p className="note">¿Te quedaste en blanco? Di «otra vez». Con los auriculares: doble toque = ya estoy listo, triple toque = repetir.</p>}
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

      {status === "done" && lesson.id === PLACEMENT_ID && <PlacementResult />}
      {status === "done" && lesson.track === "check" && lesson.id !== PLACEMENT_ID && <CheckpointResult id={lesson.id} />}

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

/** Where to start, from the six placement answers. Modules 9–12 aren't written yet, so 9 points to the 8 simulation. */
function PlacementResult() {
  const r = placement(loadAttempts());
  const target = r.module === 9 ? "l08" : `l0${r.module}`;
  return (
    <section className="card">
      <h3>Tu punto de partida: módulo {r.module}</h3>
      <p>
        Lo básico (módulos 1–4): {r.early}% · Lo siguiente (5–8): {r.late}%.
      </p>
      <p className="note">
        {r.module === 1
          ? "Empieza por el principio: irás rápido por lo que ya sabes y el audio repasa lo que te cueste."
          : r.module === 5
            ? "Lo básico ya lo tienes. Empieza en el módulo 5; si algo de antes te cuesta, vuelve cuando quieras."
            : "Vas muy bien. Los módulos 9–12 están en camino: mientras tanto, haz la simulación del metro (módulo 8) y los laboratorios."}
      </p>
      <p>
        <a className="btn" href={`/lesson/${target}`}>
          ▶ Ir al módulo {r.module === 9 ? 8 : r.module}
        </a>
      </p>
    </section>
  );
}

function CheckpointResult({ id }: { id: string }) {
  const r = checkpoint(loadAttempts(), id);
  return (
    <section className="card">
      <h3>{r.passed ? "¡Prueba superada!" : "Casi: repítela cuando quieras"}</h3>
      <p>
        {r.score}% de media en {r.tries} respuestas (hace falta un 70%).
      </p>
      <p className="note">Tu radar de preparación para Londres está en Mi progreso.</p>
    </section>
  );
}

