"use client";
import "@/styles/feat-jan.css";
import { successCue } from "@/lib/success";
import { savePlace } from "@/lib/resume";
import RepairBank, { LearningBanner } from "@/components/RepairBank";
import { rememberSpeed, speedFor } from "@/lib/speed-memory";
import { lockedIn, readSkipLocked, saveSkipLocked } from "@/lib/report-extras";
import { englishTitle } from "@/lib/brand";
/**
 * The lesson player: eyes-free, earphones in, phone in a pocket. It plays the timeline segment by segment, opens the mic
 * after each Spanish prompt (a chime says when), scores the answer on the phone, plays the model answer, and says one
 * thing back. The lock screen's play, pause, next and back control it. Everything on screen is optional to look at.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { isEcho } from "@/lib/echo";
import type { Attempt, DecodeSegment, Lesson, PairSegment, PeelSegment, PromptSegment, RhythmSegment, Segment, ShadowSegment, StreetSegment, SubtextSegment, Tag, Voice } from "@/lib/types";
import { beat, chime, ding, duckBed, envelopeOfUrl, onInterrupt, onMic, playStem, setBed, setVolumes, sfx, speak, wait, warmVoice } from "@/lib/audio";
import { browserKind, listenNote, micHelp, type BrowserKind } from "@/lib/browser";
import { audioSession, canRecognise, isMobile, listen, releaseMic, trackMedia } from "@/lib/listen";
import { isSavedOffline, prefetch, saveForOffline } from "@/lib/offline";
import { send } from "@/lib/outbox";
import InstallPrompt from "./InstallPrompt";
import ReportProblem from "./ReportProblem";
import { acousticFlags } from "@/lib/acoustic";
import { SELF_GRADE, closer, envelopeMatch, envelopeOf, hasKeys, scoreAttempt, spokenFeedback, weakestSounds, words } from "@/lib/score";
import { missedBit } from "@/lib/missed";
import { CARRY_ES, DIALECT_WATCH, MISS_ES, RESET_ES, adaptPace, daysAway, drillAcross, missSummary, primerFor, tired, tuneUp, warmUp } from "@/lib/smart-coach";
import { ALL_LESSONS } from "@/lib/lessons-list";
import { contour, movement, shape, tuneOf, tuneTip } from "@/lib/pitch";
import { beatFeedback, beatScore, stressContrast, stressedWords } from "@/lib/rhythm";
import { pillars } from "@/lib/pillars";
import { PLACEMENT_ID, checkpoint, placement } from "@/lib/placement";
import { history, isPeriodic } from "@/lib/periodic";
import { dueNow, review } from "@/lib/recall";
import { keepAwake } from "@/lib/awake";
import MicCheck from "./MicCheck";
import { DEFAULTS, PAUSE_X, deviceId, getCapsule, loadAttempts, loadSettings, putCapsule, saveAttempt, saveSettings, type Settings } from "@/lib/store";
import dynamic from "next/dynamic";
import { tierOf, count as countTry, fresh as freshMastery, locked, type Mastery } from "@/lib/drill";
import Pips from "./Pips";
// The score card (with its pitch curve and video maker) loads only once there is a score to show.
const ScoreCard = dynamic(() => import("./ScoreCard"), { ssr: false });
import { TAG_ES } from "@/lib/tags-es";
import CoachFace, { type Mood, type MouthShape } from "./CoachFace";

type Stems = Record<string, string>;
// A second of silence, looped while a lesson plays, so the phone keeps the lock-screen controls (Media Session).
const SILENCE = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";


/** Lesson 1 takes are kept on this phone only when the learner turns that on in Mi progreso (18 Dec: no silent recordings). */
function keepsCapsule(): boolean {
  try {
    return localStorage.getItem("loopdeck.capsule.keep") === "1";
  } catch {
    return false;
  }
}

export default function Player({ lesson, stems, face = false, onSegment }: { lesson: Lesson; stems: Stems; face?: boolean; onSegment?: (id: string) => void }) {
  const [s, setS] = useState<Settings>(DEFAULTS);
  // Load the device's English voice while the page sits idle (18 Dec), so Start doesn't freeze on the first line.
  useEffect(() => warmVoice("en", "a", s.flavour), []); // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0);
  const [status, setStatus] = useState<"idle" | "playing" | "paused" | "done">("idle");
  const [line, setLine] = useState<{ es?: string; en?: string; who?: string } | null>(null);
  const [listening, setListening] = useState(false);
  /** The Spanish sentence being answered, on screen to glance back at (17 Dec: "no visible Spanish prompt line"). */
  const [cue, setCue] = useState<string | null>(null);
  /** Which sentence of the lesson this is ("Frase 3 de 6"), counted over its prompts. */
  const [pos, setPos] = useState<{ n: number; of: number } | null>(null);
  const [last, setLast] = useState<(Attempt & { take?: string | null; model?: string | null }) | null>(null);
  const [drill, setDrill] = useState<Tag | null>(null);
  const [carry, setCarry] = useState<string | null>(null);
  const carryTagRef = useRef<Tag | null>(null);
  const [mouth, setMouth] = useState<MouthShape>(null);
  const [mood, setMood] = useState<Mood>("neutral");
  const [zoom, setZoom] = useState(false);
  const [pocket, setPocket] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [lost, setLost] = useState<"" | "sent" | "kept">("");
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
  const [browser, setBrowser] = useState<BrowserKind>("other");
  // Where this lesson was left last time (segment index), to carry on from there.
  const RESUME = `loopdeck.resume.${lesson.id}`;
  const [resumeAt, setResumeAt] = useState(0);
  const [peek, setPeek] = useState(false);
  const [micBlocked, setMicBlocked] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [battery, setBattery] = useState<number | null>(null);
  const [poll, setPoll] = useState<"" | "asked" | "done">("");
  const [welcome, setWelcome] = useState(false);
  const [offline, setOffline] = useState<"" | "saving" | "saved" | "failed">("");
  const [starred, setStarred] = useState(false);
  // The screen stays on while the lesson plays (a locked screen stops the mic on Android).
  useEffect(() => (status === "playing" ? keepAwake(() => pause()) : undefined), [status]);
  const [android, setAndroid] = useState(false);
  useEffect(() => setAndroid(/Android/i.test(navigator.userAgent)), []);
  const statusRef = useRef(status);
  statusRef.current = status;
  const welcomeRef = useRef(welcome);
  welcomeRef.current = welcome;
  const lastPrompt = useRef<PromptSegment | null>(null);
  useEffect(() => {
    quickMin.current = Number(/[?&]min=(2|3|5|10)\b/.exec(location.search)?.[1] ?? 0);
    const st0 = loadSettings();
    // 1 Jan (#34): the speed you last chose for this kind of lesson.
    const st = { ...st0, speed: (speedFor(lesson.id) ?? st0.speed) as typeof st0.speed };
    document.body.classList.toggle("commute", !!st.commute);
    setS(st);
    setVolumes({ voice: st.voiceVol, fx: st.fxVol, haptics: st.haptics });
    setRecognises(canRecognise());
    setBrowser(browserKind(navigator.userAgent));
    try {
      setResumeAt(Number(localStorage.getItem(RESUME) || 0));
    } catch {
      /* private mode */
    }
    const offMic = onMic((lv) => setMicLevel((m) => (Math.abs(m - lv) > 0.01 ? lv : m)));
    // A phone call (iOS "interrupted"): pause cleanly; when it ends, a short welcome back.
    const offInt = onInterrupt((on) => {
      if (on && statusRef.current === "playing") {
        pause();
        setWelcome(true);
      } else if (!on && welcomeRef.current) {
        chime();
        setWelcome(false);
      }
    });
    // Battery low: a nudge to save this module for offline before the signal goes.
    const nav = navigator as Navigator & { getBattery?: () => Promise<{ level: number; charging: boolean }> };
    void nav.getBattery?.().then((b) => !b.charging && setBattery(b.level)).catch(() => {});
    return () => (offMic(), offInt());
  }, []);
  const update = (p: Partial<Settings>) => {
    const n = { ...s, ...p };
    setS(n);
    saveSettings(n);
    if (p.speed !== undefined) rememberSpeed(lesson.id, p.speed);
    document.body.classList.toggle("commute", !!n.commute);
    setVolumes({ voice: n.voiceVol, fx: n.fxVol, haptics: n.haptics });
    // Settings in the look: sunlight contrast and the readable font, on the whole page.
    document.documentElement.classList.toggle("sunlight", !!n.sunlight);
    document.documentElement.classList.toggle("readable", !!n.readable);
    if ((p.bed || p.bedLevel !== undefined) && status === "playing") setBed(lesson.bed ?? n.bed, n.bedLevel ?? 0.12);
  };

  // What the app said last, to spot its own voice coming back through laptop speakers (18 Dec).
  const lastSpoken = useRef("");
  const [echoNote, setEchoNote] = useState("");
  const setStatusNote = (t: string) => {
    setEchoNote(t);
    setTimeout(() => setEchoNote(""), 7000);
  };
  const sayLine = useCallback(
    async (seg: { id: string; text: string; lang: "en" | "es"; voice: Voice }, signal: AbortSignal, rate: number = s.speed) => {
      setLine(seg.lang === "es" ? { es: seg.text, who: seg.voice } : { en: seg.text, who: seg.voice });
      lastSpoken.current = seg.text;
      const stem = stems[seg.id];
      if (stem) await playStem(stem, { rate, signal, who: seg.voice });
      // Breath groups marked "|" in a script become a short pause in the device voice.
      else await speak(seg.text.replace(/\s*\|\s*/g, ", "), { lang: seg.lang, voice: seg.voice, flavour: s.flavour, rate, signal });
      await wait(250, signal);
    },
    [s.flavour, s.speed, stems],
  );

  type Scored = Attempt & { take?: string | null; model?: string | null };
  // 26 Dec (#23, parity with the Spanish course): two dots per phrase. One clean answer, then one from memory.
  const [mastery, setMastery] = useState<Record<string, Mastery>>({});
  type Kind = NonNullable<Attempt["kind"]>;
  /** What hearing an answer came to: a scored attempt; null (nothing to score, or the self-grade card is up); or
   * "again" (the learner asked for the prompt again, or said nothing at all), which is never held against them. */
  /** again: say it again; slower: again, slowly; lost: "I don't know" / "what does that mean?", so build a bridge. */
  type Cmd = "again" | "slower" | "lost" | "skip" | "save" | "unclear";
  type Heard = Scored | null | Cmd;
  const isCmd = (x: Heard): x is Cmd => typeof x === "string";
  /** One "didn't catch that" per prompt; a second miss is scored as it is, so nobody loops forever. */
  const unclearOnce = useRef(false);
  /*
   * Step by step (the owner, 17 Dec, with Gemini: "the flow is fighting the learner… nothing should auto-advance behind
   * the user's back"). On computers by default, and for anyone in Ajustes: after each sentence is asked, the mic waits
   * for 🎙️ Hablar; after the result and the right answer, nothing moves until Siguiente or Repetir. Phones keep the
   * hands-free flow for earphones in a pocket, unless switched on.
   */
  const [desk, setDesk] = useState(false);
  useEffect(() => setDesk(!isMobile()), []);
  const stepRef = useRef(false);
  stepRef.current = s.stepMode ?? desk;
  const [gate, setGate] = useState<null | "speak" | "next">(null);
  const gateRes = useRef<((v: "go" | "again") => void) | null>(null);
  const waitGate = (kind: "speak" | "next", signal: AbortSignal) =>
    new Promise<"go" | "again">((res, rej) => {
      setGate(kind);
      gateRes.current = (v) => {
        gateRes.current = null;
        setGate(null);
        res(v);
      };
      signal.addEventListener("abort", () => (gateRes.current = null, setGate(null), rej(new DOMException("stopped", "AbortError"))), { once: true });
    });
  const promptRef = useRef<((p: PromptSegment, signal: AbortSignal, queueAs?: PromptSegment) => Promise<void>) | null>(null);
  const SKIP = /^(skip|next|salta|s[aá]ltala|siguiente|paso)\b/i;
  const SAVE = /^(save this|save it|gu[aá]rda(la)?( esta)?|gu[aá]rdala)\b/i;
  const AGAIN = /^(again|repeat|one more time|sorry|pardon|what|otra vez|repite|rep[ií]telo|de nuevo|otra)\b/i;
  const SLOWER = /^(slower|slowly|more slowly|slow down|m[aá]s despacio|despacio|m[aá]s lento)\b/i;
  const LOST = /^(i don'?t know|dunno|no s[eé]|what does (that|it) mean|what does that mean|meaning|qu[eé] significa|no entiendo|no lo s[eé]|help|ayuda)\b/i;
  // The thinking pause adapts to the learner (lib/smart-coach.ts): when the voice keeps coming in late, a little more.
  const pace = useRef<{ lat: number[]; win: number[] }>({ lat: [], win: [] });
  const resetSaid = useRef<Set<string>>(new Set());
  const weakTag = useRef<Tag | null>(null);
  // Phrases missed in this session, asked again about three minutes later (once more, at most twice).
  const soonQueue = useRef<{ p: PromptSegment; at: number; times: number }[]>([]);
  const misses = useRef(0);
  // This session: when it started, each score (for the mid-lesson review and the fatigue check), the run of 90s.
  // 1 Jan (review #6): ?min=3 is a quick session, without changing the saved setting.
  const quickMin = useRef(0);
  const session = useRef<{ start: number; scores: { at: number; score: number; id: string }[]; run90: number; sped: boolean; tiredSaid: boolean }>({ start: Date.now(), scores: [], run90: 0, sped: false, tiredSaid: false });
  const [shadow, setShadow] = useState(false);
  const [lockedSet, setLockedSet] = useState<Set<string>>(new Set());
  const [skipLocked, setSkipLocked] = useState(true);
  const skipLockedRef = useRef(true);
  useEffect(() => {
    setLockedSet(lockedIn("en", lesson.id));
    const v = readSkipLocked();
    setSkipLocked(v);
    skipLockedRef.current = v;
  }, [lesson.id]);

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
      const thinkMs = (p.think ?? 3.5) * PAUSE_X[s.pause] * (s.pace || 1) * 1000;
      const asPrompt: PromptSegment = { id: p.id, kind: "prompt", es: "", answers: p.answers, tags: p.tags, think: p.think };
      if (!s.autoListen || typeof navigator === "undefined" || !navigator.mediaDevices) {
        await think(thinkMs, signal);
        return null;
      }
      // Shadow mode: say it in the pause, hear the model, tap how it went. The loop never freezes.
      if (shadow || s.shadow) {
        await think(thinkMs, signal);
        setSelf({ p: asPrompt, take: null });
        return null;
      }
      // The first time ever: why the mic, in Spanish, before the browser asks.
      try {
        if (!localStorage.getItem("loopdeck.micExplained")) {
          localStorage.setItem("loopdeck.micExplained", "1");
          await sayLine({ id: "mic.why", text: "Ahora te voy a escuchar. El móvil te pedirá el micrófono: Loop Deck no guarda grabaciones de tu voz.", lang: "es", voice: "guide" }, signal);
        }
      } catch (e) {
        if ((e as Error).name === "AbortError") throw e;
      }
      if (stepRef.current && kind === "prompt") await waitGate("speak", signal);
      setListening(true);
      duckBed(true);
      const r = new AbortController();
      ready.current = r;
      try {
        const h = await listen({ ms: thinkMs + 2500, signal, keepAudio: s.keepTake, done: r.signal, expect: p.answers[0]?.text.split(/\s+/).length });
        setListening(false);
        duckBed(false);
        ready.current = null;
        // The recogniser's error code (never audio or words), for learners who share: tells us which phones struggle.
        if (h.error && s.share) void send("/api/errors", { device: deviceId(), code: h.error, browser, lessonId: lesson.id });
        // Nothing said (fewer than 0.2 s of voice), or "otra vez": ask again, no score, nothing queued.
        const said = h.text.trim();
        const n = said ? words(said).length : 0;
        if (said && n <= 5 && LOST.test(said)) return "lost";
        if (said && n <= 3 && SKIP.test(said)) return "skip";
        if (said && n <= 4 && SAVE.test(said)) return "save";
        if (said && n <= 3 && SLOWER.test(said)) return "slower";
        if (h.voiced < 10 || (said && n <= 3 && AGAIN.test(said))) return "again";
        // The app heard itself (its own last line, or Spanish when English was expected): not scored, ask again.
        if (said && isEcho(said, lastSpoken.current, p.answers[0]?.text ?? "", "en")) {
          setStatusNote("Eso era la voz de la app saliendo por los altavoces. Con auriculares va mejor. Otra vez tú:");
          return "again";
        }
        // Pacing: how far into the thinking time the voice came in.
        if (h.firstVoiceMs !== null) {
          pace.current.lat.push(h.firstVoiceMs);
          pace.current.win.push(thinkMs);
          const next = adaptPace(pace.current.lat, pace.current.win, s.pace || 1);
          if (next !== (s.pace || 1)) update({ pace: next });
        }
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
          // Voice but no words twice running (a noisy Tube, a weak signal): switch to shadow mode for this lesson.
          if (h.recognised && h.voiced >= 10 && ++misses.current >= 2 && !shadow) {
            setShadow(true);
            await sayLine({ id: "shadow.on", text: "Aquí no te entiendo bien. Seguimos en modo sombra: tú lo dices, escuchas el modelo y me dices con un toque cómo te salió.", lang: "es", voice: "guide" }, signal);
          }
          setSelf({ p: asPrompt, take: h.blob ? URL.createObjectURL(h.blob) : null });
          return null;
        }
        misses.current = 0;
        const takeShape = shape(h.pitch);
        const heardTune = tuneOf(takeShape);
        // Every reading the recogniser offered (up to five), scored: the closest counts, so an accent isn't penalised
        // for the recogniser's first guess.
        const readings = h.alts.length ? h.alts : [said];
        const scored = readings
          .map((t) => scoreAttempt({ lessonId: lesson.id, prompt: asPrompt, heard: t, ms: take.voicedMs || h.speechMs || h.ms, pauses: take.pauses, rhythm, speed: s.speed }))
          .sort((x, y) => y.scores.overall - x.scores.overall)[0]!;
        // Not one word of the answer in what the phone heard ("Delete character", a cough, the TV): the phone misheard,
        // so no score is kept and the learner is asked again (17 Dec: 0% words but 100% fluency looked broken).
        if (scored.scores.accuracy === 0 && scored.scores.completeness === 0 && !unclearOnce.current) {
          unclearOnce.current = true;
          // 1 Jan (review #1): which browsers mishear most, for learners who share. A code and the browser, never words.
          if (s.share) void send("/api/errors", { device: deviceId(), code: "misheard", browser, lessonId: lesson.id });
          return "unclear";
        }
        unclearOnce.current = false;
        // What the sound itself shows (espeak, a dropped -s), which the transcript may have tidied away.
        const heardFlags = acousticFlags({ target: scored.target, heard: said, levels: h.levels, zcr: h.zcr }).filter((f) => !scored.flags.some((x) => x.tag === f.tag));
        const base = { ...scored, flags: [...scored.flags, ...heardFlags] };
        const mv = movement(takeShape);
        const a: Scored = {
          ...base,
          kind,
          ...(h.firstVoiceMs !== null ? { latencyMs: Math.round(h.firstVoiceMs) } : {}),
          ...(h.confidence !== null ? { confidence: Math.round(h.confidence * 100) / 100 } : {}),
          pitch: { take: takeShape, model: modelShape, movement: mv },
          tune: { heard: heardTune, wanted: p.tune ?? null },
          pillars: pillars(base, { contrast: stressContrast(h.levels), heardTune, wanted: p.tune ?? null, movement: mv }),
          take: h.blob ? URL.createObjectURL(h.blob) : null,
          model: model || null,
        };
        saveAttempt({ ...a, tags: p.tags });
        // Lesson 1's phrases keep the very first take and the latest one, on this phone, for "first day vs today".
        if (lesson.id === "l01" && h.blob && kind === "prompt" && keepsCapsule()) {
          const take = { at: a.at, blob: h.blob, scores: a.scores, target: a.target };
          void getCapsule(`first:${p.id}`).then((f) => (f ? null : putCapsule(`first:${p.id}`, take))).then(() => putCapsule(`last:${p.id}`, take)).catch(() => {});
        }
        // A recall twist moves the original phrase through the queue, not the twist.
        // Smart spacing: every answer updates the phrase's memory; a weak one comes back later in this session.
        if (kind === "prompt") {
          const mid = (queueAs ?? asPrompt).id;
          const tier = tierOf(a.scores.overall);
          setMastery((m) => ({ ...m, [mid]: countTry(m[mid] ?? freshMastery(), tier, queueAs ? "recall" : "guided") }));
        }
        if (kind === "prompt" || kind === "street") {
          const qp = queueAs ?? asPrompt;
          const { soon: again } = review(lesson.id, qp, a.scores.overall);
          if (again && kind === "prompt" && !soonQueue.current.some((x) => x.p.id === qp.id)) soonQueue.current.push({ p: qp, at: Date.now() + 3 * 60_000, times: 0 });
        }
        setLast(a);
        setSelf(null);
        session.current.scores.push({ at: Date.now(), score: a.scores.overall, id: p.id });
        session.current.run90 = a.scores.overall >= 90 ? session.current.run90 + 1 : 0;
        // Three 90s in a row: up to street speed, with a little less thinking time (undo in Ajustes).
        if (session.current.run90 >= 3 && !session.current.sped && s.speed === 1) {
          session.current.sped = true;
          update({ speed: 1.15, pace: Math.max(0.8, Math.round((s.pace || 1) * 0.85 * 100) / 100) });
          void sayLine({ id: "speedup", text: "Vas muy bien: subo a velocidad de calle. Si es mucho, vuelve a 1× en Ajustes.", lang: "es", voice: "guide" }, signal).catch(() => {});
        }
        // The face smiles and lifts its brows when you nail one.
        if (a.scores.overall >= 85) {
          setMood("happy");
          setTimeout(() => setMood("neutral"), 2500);
        }
        if (s.share)
          void send("/api/attempts", { device: deviceId(), lessonId: lesson.id, segmentId: p.id, scores: a.scores, timing: a.timing, flags: a.flags, kind });
        return a;
      } catch (e) {
        setListening(false);
        duckBed(false);
        ready.current = null;
        if ((e as Error).name === "AbortError") throw e;
        // Blocked by mistake: show how to turn it back on, for this browser.
        if ((e as Error).name === "NotAllowedError") setMicBlocked(true);
        // No mic (refused or none): the thinking pause instead, and the self-grade for this one.
        setSelf({ p: asPrompt, take: null });
        await think(thinkMs, signal);
        return null;
      }
    },
    [browser, lesson.id, s, sayLine, shadow, stems],
  );

  /** The bridge: no scolding, just the first bricks of the answer to start from. */
  const bridge = useCallback(
    async (answer: string, signal: AbortSignal, meaningEs?: string) => {
      if (meaningEs) await sayLine({ id: "bridge.means", text: meaningEs, lang: "es", voice: "guide" }, signal);
      const start = answer.split(/\s+/).slice(0, Math.min(3, Math.max(1, Math.ceil(answer.split(/\s+/).length / 3)))).join(" ");
      await sayLine({ id: "bridge", text: "Tranquilo. Empieza diciendo:", lang: "es", voice: "guide" }, signal);
      await sayLine({ id: "bridge.start", text: `${start}…`, lang: "en", voice: "a" }, signal, 0.9);
    },
    [sayLine],
  );

  /** Ask, chime, hear; and once, if the learner asks again or stays silent, ask again. */
  const ask = useCallback(
    async (p: Pick<PromptSegment, "id" | "answers" | "tags" | "think" | "tune"> & { es: string }, signal: AbortSignal, modelId: string, kind: Kind = "prompt", queueAs?: PromptSegment): Promise<Scored | null> => {
      await sayLine({ id: `${p.id}.q`, text: p.es, lang: "es", voice: "guide" }, signal);
      chime();
      let got = await hear(p, signal, modelId, kind, queueAs);
      // "Salta": straight to the model answer, no score.
      if (got === "skip") return null;
      // "Guarda esta": the phrase goes into the recall queue, then asked again.
      if (got === "save") {
        review(lesson.id, queueAs ?? { id: p.id, kind: "prompt", es: p.es, answers: p.answers, tags: p.tags, think: p.think }, 40);
        await sayLine({ id: "saved", text: "Guardada para repasar. Venga, dila:", lang: "es", voice: "guide" }, signal);
        chime();
        got = await hear(p, signal, modelId, kind, queueAs);
      }
      // Never left stranded: asked again, slower, or with the first words as a bridge. Once; then the model answer.
      if (isCmd(got)) {
        if (got === "lost") await bridge(p.answers[0]!.text, signal);
        else {
          await sayLine({ id: got === "unclear" ? "unclear" : "again", text: got === "slower" ? "Más despacio:" : got === "unclear" ? "No te he entendido bien. Otra vez:" : s.noisy ? "Hay ruido: acerca el micro. Otra vez:" : "Otra vez:", lang: "es", voice: "guide" }, signal);
          await sayLine({ id: `${p.id}.q`, text: p.es, lang: "es", voice: "guide" }, signal, got === "slower" ? 0.85 : s.speed);
        }
        chime();
        got = await hear(p, signal, modelId, kind, queueAs);
      }
      return isCmd(got) ? null : got;
    },
    [bridge, hear, s.speed, s.noisy, sayLine],
  );

  const feedback = useCallback(
    async (a: Scored | null, signal: AbortSignal) => {
      if (!a) return;
      // Silent by default (lib/drill.ts): a clean answer gets a ding, no words; the score is on screen.
      if (tierOf(a.scores.overall) === "clean") return void successCue("en");
      const fb = spokenFeedback(a);
      // Rapid fire: just the score.
      await sayLine({ id: "feedback", text: s.feedback === "rapid" ? `${a.scores.overall}.` : fb.en, lang: "en", voice: "guide" }, signal, 1.05);
      if (s.feedback === "rapid") return;
      const t = tuneTip(a.tune?.heard ?? null, a.tune?.wanted);
      if (t && a.scores.overall >= 60) await sayLine({ id: "tune", text: t.en, lang: "en", voice: "guide" }, signal, 1.05);
    },
    [s.feedback, sayLine],
  );

  const prompt = useCallback(
    async (p: PromptSegment, signal: AbortSignal, queueAs?: PromptSegment) => {
      const es = p.variants?.[s.flavour] || p.es;
      // A physical reset before the sound: the prompt's own, or the cue for the learner's weakest sound (once a lesson).
      const weak = weakTag.current;
      // The face shows where the sound lives while the cue is said.
      const cueTag = p.tags.find((t) => RESET_ES[t]) ?? null;
      if (p.reset) {
        setMouth(cueTag);
        await sayLine({ id: `${p.id}.reset`, text: p.reset, lang: "es", voice: "guide" }, signal).finally(() => setMouth(null));
      } else if (weak && p.tags.includes(weak) && RESET_ES[weak] && !resetSaid.current.has(weak)) {
        resetSaid.current.add(weak);
        setMouth(weak);
        await sayLine({ id: `reset.${weak}`, text: RESET_ES[weak]!, lang: "es", voice: "guide" }, signal).finally(() => setMouth(null));
      }
      lastPrompt.current = queueAs ?? p;
      setCue(es);
      {
        const ids = lesson.segments.filter((x) => x.kind === "prompt").map((x) => x.id);
        const n = ids.indexOf(p.id);
        setPos(n >= 0 ? { n: n + 1, of: ids.length } : null);
      }
      setStarred(false);
      const attempt = await ask({ ...p, es }, signal, p.id, "prompt", queueAs);
      // Diego's mistake, and the Guide's correction. With several, the one matching the learner's weakest sound first,
      // otherwise a different one each time. Off when the learner has turned Diego down (Ajustes).
      // A clean answer: no Diego, no model replay, no lecture. A ding, the London form if there is one, and on.
      const clean = !!attempt && tierOf(attempt.scores.overall) === "clean";
      const pool = [...(p.mistake ? [{ ...p.mistake, k: 0 }] : []), ...(p.mistakes || []).map((m, i) => ({ ...m, k: i + 1 }))];
      if (pool.length && s.diego !== "solo" && !clean) {
        const pick = pool.find((m) => "tag" in m && m.tag && m.tag === weak) ?? pool[Math.floor(Math.random() * pool.length)]!;
        const sfx = pick.k ? String(pick.k + 1) : "";
        if (s.diego !== "quick") await sayLine({ id: `${p.id}.b${sfx}`, text: pick.said, lang: "en", voice: "b" }, signal);
        await sayLine({ id: `${p.id}.fix${sfx}`, text: pick.fix, lang: "es", voice: "guide" }, signal);
      }
      // The model answer, then the London form if there is one.
      const clear = p.answers.find((a) => !a.street) || p.answers[0]!;
      const street = p.answers.find((a) => a.street);
      if (!clean) await sayLine({ id: p.id, text: clear.text, lang: "en", voice: "a" }, signal);
      if (street) {
        if (!clean) await sayLine({ id: `${p.id}.lon.es`, text: "Y en Londres:", lang: "es", voice: "guide" }, signal);
        await sayLine({ id: `${p.id}.lon`, text: street.text, lang: "en", voice: "a" }, signal);
      }
      await feedback(attempt, signal);
      // Step by step: the result and the right answer stay on screen until the learner moves on, or tries again.
      if (stepRef.current && attempt) {
        const v = await waitGate("next", signal);
        if (v === "again" && promptRef.current) return void (await promptRef.current(p, signal, queueAs));
      }
      const target = clear.text;
      const n = words(target).length;
      // Backchaining: a long sentence that didn't come out is rebuilt from the end (…in a conversation → …more confidence
      // in a conversation → the whole thing), each piece heard then said.
      if (attempt && attempt.scores.overall < 60 && n >= 8) {
        const w = target.replace(/[.?!]$/, "").split(/\s+/);
        await sayLine({ id: "back.intro", text: "Vamos por el final, a trozos.", lang: "es", voice: "guide" }, signal);
        for (const len of [3, Math.min(w.length - 1, 6), w.length]) {
          const piece = w.slice(-len).join(" ");
          const id = `${p.id}.k${len}`;
          await sayLine({ id, text: piece, lang: "en", voice: "a" }, signal, 0.9);
          chime();
          await hear({ id, answers: [{ text: piece }], tags: p.tags, think: 1.5 + len * 0.3 }, signal, id, "rhythm");
        }
      }
      // Just this bit (20 Dec): mostly right, one or two words off. Those words alone, slowly, then you, then on.
      else if (attempt && !clean && attempt.scores.overall >= 40) {
        const bit = missedBit(attempt.words);
        if (bit) {
          const id = `${p.id}.bit`;
          await sayLine({ id: "bit.intro", text: "Solo este trozo:", lang: "es", voice: "guide" }, signal);
          await sayLine({ id, text: bit, lang: "en", voice: "a" }, signal, 0.8);
          chime();
          await hear({ id, answers: [{ text: bit }], tags: p.tags, think: 1.5 }, signal, id, "rhythm");
        }
      }
      // The struggle breaker: three misses in a row on this line (across sessions) gets one tip, the model slowed, and
      // one more go.
      const mine = loadAttempts().filter((x) => x.segmentId === p.id).slice(-3);
      if (attempt && mine.length === 3 && mine.every((x) => x.scores.overall < 50)) {
        const tip = attempt.flags[0]?.note ? null : p.tags.map((t) => RESET_ES[t]).find(Boolean);
        await sayLine({ id: "struggle", text: tip ?? "Esta se te resiste. Escúchala despacio, y otra vez tú.", lang: "es", voice: "guide" }, signal);
        await sayLine({ id: p.id, text: target, lang: "en", voice: "a" }, signal, 0.75);
        chime();
        await hear({ ...p, id: `${p.id}.s2` }, signal, p.id, "prompt", queueAs ?? p);
      }
      // Grow the sentence: the same idea, longer, one step at a time.
      if (p.grow?.length) {
        await sayLine({ id: "grow.intro", text: "Ahora la hacemos crecer.", lang: "es", voice: "guide" }, signal);
        for (const [k, g] of p.grow.entries()) {
          const id = `${p.id}.g${k + 1}`;
          const a = await ask({ id, es: g.es, answers: g.answers, tags: p.tags, think: (p.think ?? 3.5) + k * 0.7 }, signal, id);
          const gClean = !!a && tierOf(a.scores.overall) === "clean";
          if (gClean) ding();
          else await sayLine({ id, text: g.answers[0]!.text, lang: "en", voice: "a" }, signal);
          const lon = g.answers.find((x) => x.street);
          if (lon) await sayLine({ id: `${id}.lon`, text: lon.text, lang: "en", voice: "a" }, signal);
          if (a && a.scores.overall < 60) await feedback(a, signal);
        }
      }
    },
    [ask, feedback, hear, s.diego, s.flavour, sayLine],
  );
  promptRef.current = prompt;

  /** A street turn: the Londoner speaks, the learner answers in their own words, and it branches. */
  const street = useCallback(
    async (g: StreetSegment, signal: AbortSignal) => {
      await sayLine({ id: g.id, text: g.line, lang: "en", voice: "local" }, signal, Math.max(1, s.speed));
      await sayLine({ id: `${g.id}.hint`, text: g.hintEs, lang: "es", voice: "guide" }, signal, 1.1);
      chime();
      let first = await hear(g, signal, `${g.id}.good`, "street");
      // "Más despacio": the Londoner again, slowly. "No sé" / "What does that mean?" / silence: what it means and the
      // first bricks of an answer, whispered. Never left stranded.
      if (first === "slower" || first === "again" || first === "unclear") {
        await sayLine({ id: g.id, text: g.line, lang: "en", voice: "local" }, signal, first === "slower" ? 0.8 : 1);
        chime();
        first = await hear(g, signal, `${g.id}.good`, "street");
      }
      if (first === "lost" || first === "again") {
        await bridge(g.answers[0]!.text, signal, g.meaningEs || g.hintEs);
        chime();
        first = await hear(g, signal, `${g.id}.good`, "street");
      }
      if (first === "skip") return void (await sayLine({ id: `${g.id}.good`, text: g.good, lang: "en", voice: "local" }, signal));
      const got = isCmd(first) ? null : first;
      const ok = !isCmd(first) && (!got || (got.scores.overall >= 70 && hasKeys(got.heard, g.keys)));
      if (!ok) {
        await sayLine({ id: `${g.id}.retry`, text: g.retry, lang: "en", voice: "local" }, signal);
        chime();
        const again = await hear({ ...g, id: `${g.id}.2` }, signal, `${g.id}.good`, "street-retry");
        if (isCmd(again)) await bridge(g.answers[0]!.text, signal);
      } else if (got && g.stretch && words(got.heard).length <= 6) {
        // Stretch it: a short good answer, made longer by one natural piece.
        await sayLine({ id: `${g.id}.stretch`, text: `Bien. Ahora alárgala: añade «${g.stretch.en}», ${g.stretch.es}.`, lang: "es", voice: "guide" }, signal);
        chime();
        const longer = `${got.heard} ${g.stretch.en}`;
        await hear({ ...g, id: `${g.id}.s`, answers: [{ text: longer }, ...g.answers.map((x) => ({ text: `${x.text} ${g.stretch!.en}` }))] }, signal, `${g.id}.good`, "street");
      }
      await sayLine({ id: `${g.id}.good`, text: g.good, lang: "en", voice: "local" }, signal);
    },
    [bridge, hear, s.speed, s.noisy, sayLine],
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
      if (isCmd(got)) {
        await sayLine({ id: d.id, text: d.answers[0]!.text, lang: "en", voice: "local" }, signal, got === "slower" ? 0.8 : 1);
        chime();
        got = await hear({ id: d.id, answers: d.answers, tags: d.tags, think: 3.5 }, signal, `${d.id}.plain`, "decode");
      }
      await sayLine({ id: `${d.id}.plain`, text: d.answers[0]!.text, lang: "en", voice: "a" }, signal);
      await sayLine({ id: `${d.id}.es`, text: `Quiere decir: ${d.es}`, lang: "es", voice: "guide" }, signal);
      if (got && !isCmd(got)) await feedback(got, signal);
    },
    [feedback, hear, sayLine],
  );

  /** The rhythm drill: the count-in, then the learner speaks over the beat and the strong syllables are timed. */
  /** The beat-timed take: four clicks to count in, then the learner on eight beats; stressed syllables timed (±120 ms). */
  const beatSolo = useCallback(
    async (seg: { id: string; chunk: string; bpm: number; tags: Tag[] }, signal: AbortSignal) => {
      const plain = seg.chunk.toLowerCase();
      const strong = [0, 2];
      let beats: number[] = [];
      const clicks = beat({ bpm: seg.bpm, beats: 12, strong, signal, onTimes: (t) => (beats = t) });
      if (!s.autoListen || typeof navigator === "undefined" || !navigator.mediaDevices) return clicks;
      const ms = (12 * 60000) / seg.bpm + 300;
      let h: Awaited<ReturnType<typeof listen>> | null = null;
      setListening(true);
      // The screen stays on through a beat drill (the phone is usually in hand for these).
      const wl = await (navigator as Navigator & { wakeLock?: { request: (t: "screen") => Promise<{ release: () => Promise<void> }> } }).wakeLock?.request("screen").catch(() => null);
      try {
        [h] = await Promise.all([listen({ ms, signal, hold: true }), clicks]);
      } catch (e) {
        if ((e as Error).name === "AbortError") throw e;
        await clicks.catch(() => {});
      } finally {
        setListening(false);
        void wl?.release().catch(() => {});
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

  const rhythmDrill = useCallback(
    async (seg: RhythmSegment, signal: AbortSignal) => {
      await sayLine({ id: `${seg.id}.intro`, text: "Ahora con ritmo. Las sílabas fuertes caen en el golpe. Escucha primero.", lang: "es", voice: "guide" }, signal);
      setLine({ en: seg.chunk, who: "guide" });
      await beat({ bpm: seg.bpm, beats: 4, strong: [0, 2], signal });
      await sayLine({ id: seg.id, text: seg.chunk.toLowerCase(), lang: "en", voice: "a" }, signal, 0.95);
      await sayLine({ id: `${seg.id}.you`, text: "Tú. Cuatro golpes y entras.", lang: "es", voice: "guide" }, signal);
      await beatSolo(seg, signal);
    },
    [beatSolo, sayLine],
  );

  /**
   * Shadow and groove, like learning a groove on an instrument: (1) listen, with a pulse on the stressed syllables;
   * (2) speak along with the London voice at 0.85×, locking jaw and pitch onto theirs; (3) solo drop: the voice goes,
   * the beat stays, and you deliver it on your own at street speed, timed against the clicks.
   */
  const shadowDrill = useCallback(
    async (seg: ShadowSegment, signal: AbortSignal) => {
      const plain = seg.chunk.toLowerCase();
      setLine({ en: seg.chunk, who: "guide" });
      await sayLine({ id: "shadow.1", text: "Sombra y ritmo. Uno: escucha, con el pulso en las sílabas fuertes.", lang: "es", voice: "guide" }, signal);
      await Promise.all([beat({ bpm: seg.bpm, beats: 8, strong: [0, 2], signal }), sayLine({ id: seg.id, text: plain, lang: "en", voice: "a" }, signal, 1)]);
      await sayLine({ id: "shadow.2", text: "Dos: dilo a la vez que ella, más despacio. Pega tu boca a la suya.", lang: "es", voice: "guide" }, signal);
      for (let k = 0; k < 2; k++) await sayLine({ id: seg.id, text: plain, lang: "en", voice: "a" }, signal, 0.85);
      await sayLine({ id: "shadow.3", text: "Tres: solo. La voz se va, el ritmo sigue. Cuatro golpes y entras tú, a velocidad de calle.", lang: "es", voice: "guide" }, signal);
      await beatSolo(seg, signal);
    },
    [beatSolo, sayLine],
  );

  /** A listening attempt (anchor hunt, contrast pair) saved for the radar: caught or not. */
  const saveListen = useCallback(
    (id: string, kind: "peel" | "pair", target: string, heard: string, caught: boolean, tags: Tag[]) => {
      const v = caught ? 100 : 30;
      const a: Scored = { lessonId: lesson.id, segmentId: id, at: new Date().toISOString(), target, heard, matched: caught ? target : null, street: false, scores: { accuracy: v, completeness: v, flow: v, rhythm: null, overall: v }, timing: { ms: 0, wordsPerSec: 0, pauses: 0 }, flags: [], words: [], engine: "device", kind };
      saveAttempt({ ...a, tags });
    },
    [lesson.id],
  );

  /** Listen once, for a word or a line, with no score card: the text heard (or "" for none or a command). */
  const catchWord = useCallback(
    async (id: string, answers: { text: string }[], tags: Tag[], signal: AbortSignal): Promise<string> => {
      if (!s.autoListen || typeof navigator === "undefined" || !navigator.mediaDevices) {
        await think(3500 * PAUSE_X[s.pause], signal);
        return "";
      }
      setListening(true);
      duckBed(true);
      const r = new AbortController();
      ready.current = r;
      try {
        const h = await listen({ ms: 3500 * PAUSE_X[s.pause] * (s.pace || 1) + 2000, signal, done: r.signal });
        return h.voiced >= 10 ? h.text.trim() : "";
      } catch (e) {
        if ((e as Error).name === "AbortError") throw e;
        return "";
      } finally {
        setListening(false);
        duckBed(false);
        ready.current = null;
      }
    },
    [s],
  );

  /**
   * The peel-back loop: (1) the raw street hit, no text; (2) the anchor hunt, one word; (3) the fused pieces revealed and
   * the line again; then the ladder: at 1.1× over noise, to check the ear still catches it.
   */
  const peel = useCallback(
    async (g: PeelSegment, signal: AbortSignal) => {
      setLine(null);
      await sayLine({ id: `${g.id}.fast`, text: g.full, lang: "en", voice: "local" }, signal, 1);
      await sayLine({ id: `${g.id}.ask`, text: g.askEs, lang: "es", voice: "guide" }, signal);
      chime();
      const heard = await catchWord(g.id, g.anchors.map((t) => ({ text: t })), g.tags, signal);
      const hit = g.anchors.find((x) => ` ${words(heard).join(" ")} `.includes(` ${words(x).join(" ")} `));
      saveListen(g.id, "peel", g.anchors[0]!, heard, !!hit, g.tags);
      await sayLine({ id: hit ? "peel.yes" : "peel.no", text: hit ? `¡Eso es! «${hit}».` : `Era «${g.anchors[0]}». Escucha cómo se esconde.`, lang: "es", voice: "guide" }, signal);
      setLine({ en: g.fast, es: g.es });
      for (const [k, part] of g.slow.split(/\s*–\s*/).entries()) {
        await sayLine({ id: `${g.id}.slow${k}`, text: part, lang: "en", voice: "a" }, signal, 0.8);
        await wait(250, signal);
      }
      await sayLine({ id: `${g.id}.es`, text: `Quiere decir: ${g.es}`, lang: "es", voice: "guide" }, signal);
      await sayLine({ id: `${g.id}.fast`, text: g.full, lang: "en", voice: "local" }, signal, 1);
      // The ladder's last rung: faster, over the café or the platform.
      await sayLine({ id: "peel.noise", text: "Y ahora, como en la calle: más rápido y con ruido.", lang: "es", voice: "guide" }, signal);
      const base = lesson.bed ?? s.bed;
      if (base === "studio") setBed(g.clutter || "cafe", 0.16);
      await sayLine({ id: `${g.id}.fast`, text: g.full, lang: "en", voice: "local" }, signal, 1.1);
      if (base === "studio") setBed("studio");
    },
    [catchWord, lesson.bed, s.bed, saveListen, sayLine],
  );

  /** Spot the trap: one of two near-identical lines; the learner says it back; both are played to compare. */
  const pair = useCallback(
    async (g: PairSegment, signal: AbortSignal) => {
      const pick = Math.random() < 0.5 ? "a" : "b";
      const it = g[pick];
      const other = g[pick === "a" ? "b" : "a"];
      await sayLine({ id: "pair.ask", text: "¿Cuál oyes? Repítela.", lang: "es", voice: "guide" }, signal);
      await sayLine({ id: `${g.id}.${pick}`, text: it.en, lang: "en", voice: "a" }, signal);
      chime();
      const heard = await catchWord(g.id, [{ text: it.en }], g.tags, signal);
      const said = heard ? closer(heard, g.a.en, g.b.en) : null;
      const right = said === pick;
      saveListen(g.id, "pair", it.en, heard, right, g.tags);
      setLine({ en: `${g.a.en}  ·  ${g.b.en}` });
      await sayLine({ id: right ? "pair.yes" : "pair.no", text: right ? `¡Bien! Era «${it.en}»: ${it.es}.` : `Era «${it.en}», ${it.es}. No «${other.en}», ${other.es}.`, lang: "es", voice: "guide" }, signal);
      await sayLine({ id: "pair.both", text: "Las dos:", lang: "es", voice: "guide" }, signal);
      await sayLine({ id: `${g.id}.a`, text: g.a.en, lang: "en", voice: "a" }, signal);
      await wait(350, signal);
      await sayLine({ id: `${g.id}.b`, text: g.b.en, lang: "en", voice: "a" }, signal);
    },
    [catchWord, saveListen, sayLine],
  );

  /** What they said vs what they meant: the line, a beat to think, then both meanings. */
  const subtext = useCallback(
    async (g: SubtextSegment, signal: AbortSignal) => {
      setLine({ en: g.line });
      await sayLine({ id: g.id, text: g.line, lang: "en", voice: g.voice || "local" }, signal);
      await sayLine({ id: "subtext.ask", text: "¿Qué quiere decir de verdad?", lang: "es", voice: "guide" }, signal);
      await think(3000 * PAUSE_X[s.pause], signal);
      await sayLine({ id: `${g.id}.said`, text: `Literalmente: ${g.saidEs}`, lang: "es", voice: "guide" }, signal);
      await sayLine({ id: `${g.id}.meant`, text: `Pero quiere decir: ${g.meantEs}`, lang: "es", voice: "guide" }, signal);
      await sayLine({ id: g.id, text: g.line, lang: "en", voice: g.voice || "local" }, signal);
    },
    [s.pause, sayLine],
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
        case "peel":
          return peel(seg, signal);
        case "pair":
          return pair(seg, signal);
        case "subtext":
          return subtext(seg, signal);
        case "sfx":
          return sfx(seg.sound, signal);
        case "rhythm":
          return rhythmDrill(seg, signal);
        case "shadow":
          return shadowDrill(seg, signal);
        case "xray":
          // The speed ladder: street (1.15×), clear London (1×), peeled apart (0.75×), then street again.
          await sayLine({ id: `${seg.id}.fast`, text: seg.full, lang: "en", voice: "a" }, signal, 1.15);
          await sayLine({ id: `${seg.id}.fast`, text: seg.full, lang: "en", voice: "a" }, signal, 1);
          await sayLine({ id: `${seg.id}.intro`, text: "Rayos X. Más despacio: así se juntan las palabras.", lang: "es", voice: "guide" }, signal);
          for (const [k, part] of seg.slow.split(/\s*–\s*/).entries()) {
            setLine({ en: seg.fast, es: seg.es });
            await sayLine({ id: `${seg.id}.slow${k}`, text: part, lang: "en", voice: "a" }, signal, 0.75);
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
    [decode, pair, peel, prompt, rhythmDrill, shadowDrill, street, subtext, s.flavour, sayLine],
  );

  run.current = async (from: number, list = lesson.segments) => {
    const skipNow = skipLockedRef.current && lockedSet.size > 0 && lockedSet.size < lesson.segments.filter((x) => x.kind === "prompt").length;
    ctrl.current?.abort();
    const c = new AbortController();
    ctrl.current = c;
    setStatus("playing");
    setBed(lesson.bed ?? s.bed, s.bedLevel ?? 0.12);
    if (s.autoListen) audioSession("play-and-record");
    if (!silence.current) {
      silence.current = new Audio(SILENCE);
      trackMedia(silence.current);
      silence.current.loop = true;
    }
    void silence.current.play().catch(() => {});
    const history = loadAttempts();
    // With no history yet, the habit this learner's Spanish most often brings (the interference predictor).
    weakTag.current = weakestSounds(history, 1)[0]?.tag ?? DIALECT_WATCH[s.flavour];
    if (from === 0) session.current = { start: Date.now(), scores: [], run90: 0, sped: false, tiredSaid: false };
    const core = !lesson.track || lesson.track === "core";
    try {
      // The warm-up: two or three phrases from earlier lessons with the learner's weakest sound, not said for days.
      // The story so far: Ana and Diego, episode by episode.
      if (from === 0 && list === lesson.segments && lesson.episode) await sayLine({ id: "ep.before", text: lesson.episode.beforeEs, lang: "es", voice: "guide" }, c.signal);
      if (from === 0 && list === lesson.segments) {
        // Back after five days or more: a rust-shaker from the recall queue before anything new.
        if (daysAway(history) >= 5) {
          const rust = dueNow(6).map((d) => d.prompt);
          if (rust.length) {
            await sayLine({ id: "rust", text: "Hace unos días que no practicas. Primero sacudimos el óxido: unas frases de antes.", lang: "es", voice: "guide" }, c.signal);
            for (const p of rust) await prompt(p, c.signal, p);
          }
        }
        // The 60-second ear primer: three London reductions, the full form then as it's said.
        if (core && lesson.module >= 2) {
          await sayLine({ id: "primer", text: "Calienta el oído: así se encogen las palabras en Londres.", lang: "es", voice: "guide" }, c.signal);
          for (const [full, said] of primerFor(new Date())) {
            setLine({ en: `${full} → ${said}` });
            await sayLine({ id: `primer.${said}`, text: full, lang: "en", voice: "a" }, c.signal, 1);
            await sayLine({ id: `primer.${said}.lon`, text: said, lang: "en", voice: "local" }, c.signal, 1.15);
          }
        }
        // Before a street simulation: the weak lines from the three modules before it.
        const tune = tuneUp(history, ALL_LESSONS, lesson);
        if (tune.length) {
          await sayLine({ id: "tuneup", text: "Antes de salir a la calle, afinamos lo que más te costó.", lang: "es", voice: "guide" }, c.signal);
          for (const p of tune) await prompt(p, c.signal, p);
        }
        const wu = warmUp(history, ALL_LESSONS, lesson);
        if (wu.length) {
          await sayLine({ id: "warmup", text: "Calentamiento: unas frases de antes, para despertar la boca.", lang: "es", voice: "guide" }, c.signal);
          for (const p of wu) await prompt(p, c.signal);
          await sayLine({ id: "warmup.end", text: "Muy bien. Empezamos.", lang: "es", voice: "guide" }, c.signal);
        }
      }
      for (let k = from; k < list.length; k++) {
        // Lines already locked in (28 Dec): skipped on a replay when the learner chooses; the review still brings them back.
        if (skipNow && list === lesson.segments && list[k]!.kind === "prompt" && lockedSet.has(list[k]!.id)) continue;
        idx.current = k;
        setI(k);
        onSegment?.(list[k]!.id);
        if (list === lesson.segments) {
          try {
            localStorage.setItem(RESUME, String(k));
          } catch {
            /* private mode */
          }
          // 1 Jan (review, resume card): Today shows «Continue: <lesson>, frase 6/12» and returns to this exact part.
          const seg = list[k]!;
          savePlace(`/lesson/${lesson.id}`, k, `${lesson.titleEs} · parte ${k + 1}/${list.length}`, false, seg.kind === "prompt" ? { phraseId: seg.id, phrase: seg.answers[0]?.text, score: last?.scores.overall } : {});
        }
        // The next two parts' recordings, fetched now so there's no gap between voices.
        const next = list.slice(k + 1, k + 3).map((x) => x.id);
        prefetch(Object.entries(stems).filter(([id]) => next.some((n) => id === n || id.startsWith(`${n}.`))).map(([, u]) => u));
        if ("mediaSession" in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: `${lesson.titleEs} · ${k + 1}/${list.length}`, artist: last ? `Loop Deck · última: ${last.scores.overall}%` : englishTitle, album: `Módulo ${lesson.module}` });
        await play(list[k]!, c.signal);
        // The commute timer: time's up, so stop at this natural break; next time carries on from here.
        if ((quickMin.current || s.sessionMin) > 0 && Date.now() - session.current.start >= (quickMin.current || s.sessionMin) * 60_000 && k < list.length - 1) {
          await sayLine({ id: "timeup", text: "Tiempo cumplido. Lo dejamos aquí y la próxima vez seguimos justo desde este punto.", lang: "es", voice: "guide" }, c.signal);
          try {
            localStorage.setItem(RESUME, String(k + 1));
          } catch {
            /* private mode */
          }
          setResumeAt(k + 1);
          pause();
          return;
        }
        // Halfway: the lines from the first half that didn't land, once more, before new blocks go on top.
        if (list === lesson.segments && k === Math.floor(list.length / 2)) {
          const weakIds = new Set(session.current.scores.filter((x) => x.score < 75).map((x) => x.id));
          const again = list.slice(0, k).filter((x): x is PromptSegment => x.kind === "prompt" && weakIds.has(x.id)).slice(0, 2);
          if (again.length) {
            await sayLine({ id: "midreview", text: "Mitad de la lección. Repasamos lo que no salió.", lang: "es", voice: "guide" }, c.signal);
            for (const p of again) await prompt({ ...p, grow: undefined }, c.signal, p);
          }
        }
        // Tiredness: after 18 minutes, if the scores have dropped, offer to stop (it's all saved).
        if (!session.current.tiredSaid && tired(session.current.scores, session.current.start)) {
          session.current.tiredSaid = true;
          await sayLine({ id: "tired", text: "Llevas un buen rato y se nota el cansancio. Puedes parar aquí cuando quieras: está todo guardado.", lang: "es", voice: "guide" }, c.signal);
        }
        // A phrase missed a few minutes ago, back inside the same walk.
        const back = soonQueue.current.find((x) => x.at <= Date.now() && x.times < 2);
        if (back && list[k]!.kind !== "say") {
          back.times++;
          back.at = Date.now() + 4 * 60_000;
          await sayLine({ id: "soon", text: "Una de hace un rato:", lang: "es", voice: "guide" }, c.signal);
          await prompt(back.p, c.signal, back.p);
          soonQueue.current = soonQueue.current.filter((x) => x.times < 2);
        }
      }
      // The wrap (lib/drill.ts): two from memory, the weakest of this walk, so you leave on a win and they get a second hit.
      if (list === lesson.segments && !c.signal.aborted) {
        const best = new Map<string, number>();
        for (const x of session.current.scores) best.set(x.id, Math.max(best.get(x.id) ?? 0, x.score));
        const two = list
          .filter((x): x is PromptSegment => x.kind === "prompt" && best.has(x.id))
          .sort((a, b) => best.get(a.id)! - best.get(b.id)!)
          .slice(0, 2);
        if (two.length === 2) {
          await sayLine({ id: "wrap", text: "Dos rápidas, de memoria.", lang: "es", voice: "guide" }, c.signal);
          for (const p of two) await prompt({ ...p, grow: undefined, reset: undefined, mistake: undefined, mistakes: undefined }, c.signal, p);
        }
      }
      if (list === lesson.segments && lesson.episode) await sayLine({ id: "ep.after", text: lesson.episode.afterEs, lang: "es", voice: "guide" }, c.signal);
      // One thing to carry into the day: the sound that cost most in this lesson (or the one it trained most).
      const mine = loadAttempts().filter((a) => a.lessonId === lesson.id);
      const tagCount = new Map<Tag, number>();
      for (const x of list) if ("tags" in x) for (const t of x.tags) tagCount.set(t, (tagCount.get(t) || 0) + 1);
      const carryTag = weakestSounds(mine, 1)[0]?.tag ?? [...tagCount.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
      if (carryTag && list === lesson.segments) {
        setCarry(CARRY_ES[carryTag]);
        carryTagRef.current = carryTag;
        await sayLine({ id: `carry.${carryTag}`, text: CARRY_ES[carryTag], lang: "es", voice: "guide" }, c.signal);
      }
      setStatus("done");
      savePlace(`/lesson/${lesson.id}`, 0, lesson.titleEs, true);
      try {
        localStorage.removeItem(RESUME);
      } catch {
        /* private mode */
      }
      setResumeAt(0);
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

  // 1 Jan (#1): leaving the app while the mic is open (a call, a notification) pauses at that exact line; play resumes
  // there. Playing with the phone locked still works: this only fires while listening.
  useEffect(() => {
    const f = () => {
      if (document.hidden && listening) pause();
    };
    document.addEventListener("visibilitychange", f);
    return () => {
      document.removeEventListener("visibilitychange", f);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listening]);
  useEffect(() => () => document.body.classList.remove("commute"), []);

  // 1 Jan (the seventh set #24): keyboard shortcuts on a laptop. Space: play or pause. R: repeat this part.
  // S: slower on/off. Ignored while typing in a box.
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === " " && t?.tagName !== "BUTTON") {
        e.preventDefault();
        if (status === "playing") pause();
        else void run.current(status === "done" ? 0 : status === "idle" ? resumeAt : idx.current);
      } else if (e.key === "r" || e.key === "R") void run.current(idx.current);
      else if (e.key === "s" || e.key === "S") update({ speed: s.speed === 0.85 ? 1 : 0.85 });
    };
    addEventListener("keydown", f);
    return () => removeEventListener("keydown", f);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, resumeAt, s.speed]);

  // The lock screen and earphone buttons.
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({ title: lesson.title, artist: englishTitle, album: `Módulo ${lesson.module}` });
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
  // While a lesson plays, the menus hide so a stray tap never leaves it.
  useEffect(() => {
    document.body.classList.toggle("playing", status === "playing");
    return () => document.body.classList.remove("playing");
  }, [status]);
  useEffect(() => {
    document.documentElement.classList.toggle("sunlight", !!s.sunlight);
    document.documentElement.classList.toggle("readable", !!s.readable);
  }, [s.sunlight, s.readable]);
  // Keyboard, for laptops: space play/pause, R this part again, T peek at the text, S slow, 1/2/3 self-grade.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (/^(INPUT|TEXTAREA|SELECT)$/.test((e.target as HTMLElement).tagName)) return;
      if (e.code === "Space") {
        e.preventDefault();
        if (status === "playing") pause();
        else void run.current(status === "done" ? 0 : idx.current);
      } else if (e.key === "r" || e.key === "R") void run.current(idx.current);
      else if (e.key === "t" || e.key === "T") setPeek((x) => !x);
      else if (e.key === "s" || e.key === "S") update({ speed: s.speed === 0.85 ? 1 : 0.85 });
      else if (self && ["1", "2", "3"].includes(e.key)) document.querySelectorAll<HTMLButtonElement>(".selfgrade button")[Number(e.key) - 1 + (self.take ? 1 : 0)]?.click();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const weakest = status === "done" ? weakestSounds(loadAttempts().filter((a) => a.lessonId === lesson.id)) : [];
  // The 90-second drill for a sound: every line that trains it across the modules opened so far (or this lesson's).
  const drillList = (t: Tag): Segment[] => {
    const across = !lesson.track || lesson.track === "core" ? drillAcross(t, ALL_LESSONS, lesson.module) : [];
    return across.length ? across : lesson.segments.filter((x): x is PromptSegment => x.kind === "prompt" && x.tags.includes(t)).slice(0, 5);
  };
  const pct = Math.round((i / Math.max(1, lesson.segments.length - 1)) * 100);

  return (
    <div className="player" translate="no">
      <LearningBanner learn="en" />
      <RepairBank learn="en" />
      {/* Pocket mode: the whole screen is one control. Tap: play or pause. Swipe right: I'm ready / next. Swipe left: this
          part again, Spanish first. Swipe down: leave. */}
      {pocket && (
        <div
          className="pocket"
          role="application"
          aria-label="Modo bolsillo: toca para pausar, desliza a la derecha para seguir, a la izquierda para repetir, hacia abajo para salir"
          onPointerDown={(e) => (touch.current = { x: e.clientX, y: e.clientY })}
          onPointerUp={(e) => {
            const t0 = touch.current;
            touch.current = null;
            if (!t0) return;
            const dx = e.clientX - t0.x;
            const dy = e.clientY - t0.y;
            if (dy > 90 && Math.abs(dy) > Math.abs(dx)) return setPocket(false);
            if (dx > 60) {
              if (ready.current) ready.current.abort();
              else void run.current(Math.min(lesson.segments.length - 1, idx.current + 1));
              return;
            }
            if (dx < -60) return void run.current(idx.current);
            if (status === "playing") pause();
            else void run.current(status === "done" ? 0 : idx.current);
          }}
        >
          <div>
            <strong>{listening ? "🎙️ Te escucho" : status === "playing" ? "▶ Sonando" : "❚❚ En pausa"}</strong>
            <p>Toca: pausa o sigue · Desliza → ya estoy / siguiente · ← repetir · ↓ salir</p>
          </div>
        </div>
      )}
      <div className="now">
        {/* Progress, with a tick for each part that asks something of you (speaking, rhythm, x-ray, street). */}
        <div className="bar">
          <div style={{ width: `${status === "done" ? 100 : pct}%` }} />
          {lesson.segments.map((x, k) =>
            x.kind === "say" || x.kind === "sfx" ? null : <span key={x.id} className={`tick ${x.kind}`} style={{ left: `${(k / Math.max(1, lesson.segments.length - 1)) * 100}%` }} />,
          )}
        </div>
        <div className="row playerhead">
          <select aria-label="Tu español" value={s.flavour} onChange={(e) => update({ flavour: e.target.value as Settings["flavour"] })}>
            <option value="neutral">Español neutro</option>
            <option value="rioplatense">Rioplatense</option>
            <option value="andean">Colombia / Andes</option>
            <option value="caribbean">Caribe</option>
            <option value="spain">España</option>
          </select>
          <button
            className="btn ghost"
            disabled={offline === "saving" || offline === "saved"}
            onClick={async () => {
              setOffline("saving");
              setOffline((await saveForOffline(lesson.id, Object.values(stems))) ? "saved" : "failed");
            }}
          >
            {offline === "saved" || (offline === "" && isSavedOffline(lesson.id)) ? "✓ Listo para el metro (sin conexión)" : offline === "saving" ? "Guardando…" : offline === "failed" ? "No se pudo guardar todo" : "⬇ Guardar para el metro"}
          </button>
        </div>
        {(face || s.face) && (
          <CoachFace
            listening={listening}
            shape={mouth}
            mood={mood}
            zoom={zoom}
            halo={last?.pitch?.model ?? last?.pitch?.take ?? null}
            onTap={() => {
              // On an x-ray: zoom in and hear it again at 0.75×.
              const seg = lesson.segments[idx.current];
              if (seg?.kind !== "xray" || zoom) return;
              setZoom(true);
              void sayLine({ id: `${seg.id}.fast`, text: seg.full, lang: "en", voice: "a" }, new AbortController().signal, 0.75).finally(() => setZoom(false));
            }}
          />
        )}
        <button
          className={`big ${status === "playing" ? "on" : ""}`}
          // While it listens, a ring that breathes with your voice: a glance tells you the mic is on.
          style={listening ? { boxShadow: `0 0 0 ${10 + Math.min(30, micLevel * 300)}px #4ade8044` } : undefined}
          onClick={() => (status === "playing" ? pause() : void run.current(status === "done" ? 0 : status === "idle" ? resumeAt : idx.current))}
          aria-label={status === "playing" ? "Pausa" : "Reproducir"}
        >
          {status === "playing" ? "❚❚" : "▶"}
        </button>
        <button className="btn ghost" style={{ marginTop: 12 }} onClick={() => setPocket(true)}>
          Modo bolsillo
        </button>
        {status === "idle" && resumeAt > 0 && resumeAt < lesson.segments.length && (
          <p className="note">
            Sigues donde lo dejaste (parte {resumeAt + 1}).{" "}
            <a href="#" onClick={(e) => (e.preventDefault(), setResumeAt(0))}>
              Empezar desde el principio
            </a>
          </p>
        )}
        {/* Step by step or hands-free (18 Dec, as on the Spanish course): one tap, right here, not hidden in Ajustes. */}
        <div className="row es-mode" role="radiogroup" aria-label="Cómo avanza">
          <button role="radio" aria-checked={stepRef.current} className={`rp-chip small ${stepRef.current ? "on" : ""}`} onClick={() => update({ stepMode: true })}>
            👆 Paso a paso: espera por mí
          </button>
          <button role="radio" aria-checked={!stepRef.current} className={`rp-chip small ${!stepRef.current ? "on" : ""}`} onClick={() => update({ stepMode: false })}>
            🎧 Manos libres: sigue solo
          </button>
          {status === "idle" && lockedSet.size > 0 && lockedSet.size < lesson.segments.filter((x) => x.kind === "prompt").length && (
            <button
              role="switch"
              aria-checked={skipLocked}
              className={`rp-chip small ${skipLocked ? "on" : ""}`}
              title="Siguen volviendo en tu repaso"
              onClick={() => {
                const v = !skipLocked;
                setSkipLocked(v);
                skipLockedRef.current = v;
                saveSkipLocked(v);
              }}
            >
              ⏭ Saltar {lockedSet.size === 1 ? "la frase que ya tienes fijada" : `las ${lockedSet.size} frases que ya tienes fijadas`}
            </button>
          )}
          {/* Quiet (28 Dec): on a crowded bus or train, no mic. Say it in your head or under your breath, hear the model, mark yourself. */}
          {/* 1 Jan (#1): commute mode: big thumb controls, no text walls, and a pause if you leave the app while the mic is open. */}
          <button role="switch" aria-checked={!!s.commute} className={`rp-chip small ${s.commute ? "on" : ""}`} onClick={() => update({ commute: !s.commute })}>
            🚇 Modo trayecto
          </button>
          {/* 1 Jan (#5): noisy place: slower voice, longer pauses, full volume, and a closer-mic reminder. */}
          <button role="switch" aria-checked={!!s.noisy} className={`rp-chip small ${s.noisy ? "on" : ""}`} onClick={() => update(s.noisy ? { noisy: false, speed: 1, pause: "normal" } : { noisy: true, speed: 0.85, pause: "long", voiceVol: 1 })}>
            🚆 Con ruido
          </button>
          <button role="switch" aria-checked={!!s.shadow} className={`rp-chip small ${s.shadow ? "on" : ""}`} onClick={() => update({ shadow: !s.shadow })} title="Sin micro: dilo para ti, escucha el modelo y marca cómo te salió">
            🤫 Silencio: sin micro
          </button>
        </div>
        {echoNote && <p className="flag">🔊 {echoNote}</p>}
        <p className={`state${listening ? " es-pill es-pill-speak" : gate === "next" ? " es-pill es-pill-wait" : ""}`}>
          {gate === "speak" ? "Tu turno" : gate === "next" ? "Tu resultado" : listening ? "🎙️ Te escucho…" : status === "playing" ? (android ? "Escuchando · deja la pantalla encendida" : "Escuchando · puedes bloquear el móvil") : status === "paused" ? "En pausa" : status === "done" ? "¡Lección terminada!" : stepRef.current ? "Pulsa play. Paso a paso: tú decides cuándo hablar y cuándo seguir" : "Pulsa play, ponte los auriculares y guarda el móvil"}
        </p>
        {cue && status !== "idle" && (
          <p className="stepcue" lang="es">
            <span>
              {pos ? `Frase ${pos.n} de ${pos.of} · ` : ""}Di en inglés:
            </span>{" "}
            {cue}
            {pos && (
              <span className="stepdots" aria-hidden="true">
                {Array.from({ length: pos.of }, (_, k) => (
                  <i key={k} className={k < pos.n - 1 ? "done" : k === pos.n - 1 ? "now" : ""} />
                ))}
              </span>
            )}
          </p>
        )}
        {gate === "speak" && (
          <div className="stepgate" role="group" aria-label="Tu turno">
            <button className="btn big-step" onClick={() => gateRes.current?.("go")} autoFocus>
              🎙️ Hablar
            </button>
            <small>Cuando estés listo, pulsa y di la frase en inglés.</small>
          </div>
        )}
        {gate === "next" && (
          <div className="stepgate" role="group" aria-label="Tu resultado">
            <button className="btn big-step" onClick={() => gateRes.current?.("go")} autoFocus>
              Siguiente →
            </button>
            <button className="btn ghost" onClick={() => gateRes.current?.("again")}>
              ↺ Repetir
            </button>
            <small>Mira tu resultado con calma. Nada avanza hasta que tú lo digas.</small>
          </div>
        )}
        {status === "idle" && <MicCheck ui="es" lang="en-GB" />}
        {status === "playing" && s.autoListen && <p className="note">¿Te quedaste en blanco? Di «otra vez». Con los auriculares: doble toque = ya estoy listo, triple toque = repetir.</p>}
        {(shadow || s.shadow) && <p className="note">Modo sombra: lo dices en la pausa, escuchas el modelo y tocas cómo te salió.</p>}
        {s.autoListen && listenNote(browser, recognises) && <p className="note">{listenNote(browser, recognises)}</p>}
        {micBlocked && (
          <div className="flag">
            <strong>El micrófono está bloqueado.</strong> Para volver a activarlo:
            <ol>
              {micHelp(browser).map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ol>
          </div>
        )}
        {battery !== null && battery < 0.15 && offline !== "saved" && <p className="flag">Batería baja: guarda este módulo para el metro ahora, por si te quedas sin señal.</p>}
        {welcome && <p className="flag">Pausado por una llamada. Pulsa play cuando quieras seguir.</p>}
        {/* The text: off by default (no notes); key words only; or everything. Hold the peek button to glance. */}
        {(s.textMode !== "off" || peek) && line && (
          <div className="glance">
            {line.es && <p className="es">{line.es}</p>}
            {line.en && <p className="en">{s.textMode === "keys" && !peek ? keyWords(line.en) : line.en}</p>}
          </div>
        )}
      </div>

      {/* The thumb bar: play/pause, this part again, slow, and hold to peek at the text. */}
      <p className="small muted kbd-hint">Teclado: espacio = reproducir o pausa · R = repetir · S = más despacio</p>
      <nav className="transport" aria-label="Controles">
        <button onClick={() => (status === "playing" ? pause() : void run.current(status === "done" ? 0 : status === "idle" ? resumeAt : idx.current))} aria-label={status === "playing" ? "Pausa" : "Reproducir"}>
          {status === "playing" ? "❚❚" : "▶"}
        </button>
        <button onClick={() => void run.current(idx.current)} aria-label="Repetir esta parte">
          ↺
        </button>
        <button className={s.speed === 0.85 ? "on" : ""} onClick={() => update({ speed: s.speed === 0.85 ? 1 : 0.85 })} aria-label="Más despacio">
          0.85×
        </button>
        <button onPointerDown={() => setPeek(true)} onPointerUp={() => setPeek(false)} onPointerLeave={() => setPeek(false)} aria-label="Mantén pulsado para ver el texto">
          👁
        </button>
      </nav>

      {self && (
        <section className="card">
          <h3>¿Cómo te salió?</h3>
          <p className="note">Este navegador no puede comprobar las palabras. Escucha el modelo y dinos tú qué tal: lo que marques como “otra vez” vuelve en el repaso.</p>
          <div className="row selfgrade">
            {self.take && (
              <button className="btn ghost" onClick={() => void new Audio(self.take!).play()}>
                ▶ Mi versión
              </button>
            )}
            <p className="note">✋ Te corriges tú: este móvil no puede puntuar la pronunciación aquí, así que decides tú cómo te salió. El móvil no puntúa nada.</p>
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
                  review(lesson.id, self.p, v);
                  setSelf(null);
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </section>
      )}

      {last && (
        <ScoreCard
          a={last}
          lessonTitle={lesson.title}
          starred={starred}
          onStar={
            lastPrompt.current
              ? () => {
                  review(lesson.id, lastPrompt.current!, 40);
                  setStarred(true);
                }
              : undefined
          }
        />
      )}

      {/* Paused partway: one tap to say why, so the friction gets fixed (sent only with score sharing on). */}
      {status === "paused" && poll === "" && idx.current > 0 && idx.current < lesson.segments.length - 1 && (
        <section className="card">
          <h3>¿Por qué paras?</h3>
          <div className="row">
            {(
              [
                ["rapido", "Va muy rápido"],
                ["auriculares", "No tengo auriculares ahora"],
                ["micro", "El micrófono falló"],
                ["otro", "Otra cosa"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                className="btn ghost"
                onClick={() => {
                  setPoll("done");
                  if (s.share) void send("/api/lost", { device: deviceId(), lessonId: lesson.id, segmentId: `poll.${k}` });
                  if (k === "rapido") update({ speed: 0.85, pause: "long" });
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </section>
      )}

      {status === "done" && carry && (
        <section className="card">
          <h3>Para hoy</h3>
          <p>{carry}</p>
          {(() => {
            const ex = lesson.segments.find((x): x is PromptSegment => x.kind === "prompt" && !!carryTagRef.current && x.tags.includes(carryTagRef.current));
            return ex ? (
              <button className="btn ghost" onClick={() => void sayLine({ id: ex.id, text: (ex.answers.find((a) => !a.street) || ex.answers[0]!).text, lang: "en", voice: "a" }, new AbortController().signal, 0.9)}>
                ▶ Escuchar un ejemplo
              </button>
            ) : null;
          })()}
        </section>
      )}

      {status === "done" && (
        <section className="card">
          <h3>Repaso pasivo (1 minuto)</h3>
          <p className="note">Solo las frases modelo de Ana, una detrás de otra, para que el ritmo se quede solo.</p>
          <button className="btn ghost" onClick={() => void run.current(0, coolDown(lesson))}>
            ▶ Escuchar los modelos
          </button>
        </section>
      )}

      {status === "done" && <WhyMissed lessonId={lesson.id} />}

      {status === "done" && lesson.id !== "briefing" && (
        <section className="card">
          <h3>¿Te perdiste en algún momento?</h3>
          {lost ? (
            <p className="note">{lost === "sent" ? "Gracias: nos ayuda a mejorar esa parte." : "Gracias. (Para enviarlo, activa «Compartir mis notas» en Ajustes.)"}</p>
          ) : (
            <>
              <p className="note">Toca la parte donde perdiste el hilo. Solo se envía el número de la parte, sin audio ni nombre.</p>
              <div className="row">
                <button className="btn ghost" onClick={() => setLost("kept")}>
                  No, todo bien
                </button>
                {[0.2, 0.4, 0.6, 0.8, 1].map((f) => {
                  const k = Math.max(0, Math.round(f * lesson.segments.length) - 1);
                  return (
                    <button
                      key={f}
                      className="btn ghost"
                      onClick={() => {
                        const seg = lesson.segments[k]!;
                        if (s.share) {
                          void send("/api/lost", { device: deviceId(), lessonId: lesson.id, segmentId: seg.id });
                          setLost("sent");
                        } else setLost("kept");
                      }}
                    >
                      Hacia el {Math.round(f * 100)}%
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </section>
      )}

      {/* After a street simulation: the same scene, unscripted, with London Mate (when it's switched on). */}
      {status === "done" && FREE_SCENE[lesson.id] && (
        <section className="card">
          <h3>¿Seguimos sin guion?</h3>
          <p className="note">La misma escena, pero el londinense reacciona a lo que tú digas de verdad.</p>
          <a className="btn ghost" href={`/mate?scene=${FREE_SCENE[lesson.id]}`}>
            Escena libre con London Mate
          </a>
        </section>
      )}

      {status === "done" && lesson.id === "l01" && <InstallPrompt />}

      {status === "done" && lesson.id === PLACEMENT_ID && <PlacementResult />}
      {status === "done" && lesson.track === "check" && lesson.id !== PLACEMENT_ID && lesson.id !== "briefing" && <CheckpointResult id={lesson.id} />}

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
        <label className="row" style={{ gap: 8 }}>
          <input type="checkbox" checked={s.stepMode ?? desk} onChange={(e) => update({ stepMode: e.target.checked })} />
          Paso a paso: tú decides cuándo hablar y cuándo seguir (si no, todo sigue solo, para ir con el móvil en el bolsillo)
        </label>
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
            <option value={0.7}>0.7× muy despacio</option>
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
        <label>
          Volumen del fondo
          <input type="range" min={0} max={0.3} step={0.02} value={s.bedLevel ?? 0.12} onChange={(e) => update({ bedLevel: Number(e.target.value) })} />
        </label>
        <label className="check">
          <input type="checkbox" checked={s.autoListen} onChange={(e) => update({ autoListen: e.target.checked })} /> Escuchar mi respuesta y darme la nota
        </label>
        <label className="check">
          <input type="checkbox" checked={s.shadow} onChange={(e) => update({ shadow: e.target.checked })} /> Modo sombra (sin micro: dilo, escucha el modelo y marca cómo te salió)
        </label>
        <label className="check">
          <input type="checkbox" checked={s.face} onChange={(e) => update({ face: e.target.checked })} /> Mostrar la cara del coach (gasta un poco más de batería)
        </label>
        <label>
          Texto en pantalla
          <select value={s.textMode} onChange={(e) => update({ textMode: e.target.value as Settings["textMode"], showText: e.target.value !== "off" })}>
            <option value="off">Nada (sin apuntes)</option>
            <option value="keys">Solo las palabras clave</option>
            <option value="full">Todo el texto</option>
          </select>
        </label>
        <label>
          Diego
          <select value={s.diego} onChange={(e) => update({ diego: e.target.value as Settings["diego"] })}>
            <option value="full">Con sus errores y la corrección</option>
            <option value="quick">Solo la corrección</option>
            <option value="solo">Sin Diego</option>
          </select>
        </label>
        <label>
          Lo que te digo después
          <select value={s.feedback} onChange={(e) => update({ feedback: e.target.value as Settings["feedback"] })}>
            <option value="full">La nota y un consejo</option>
            <option value="rapid">Solo la nota (rápido)</option>
          </select>
        </label>
        <label>
          Sesión
          <select value={s.sessionMin} onChange={(e) => update({ sessionMin: Number(e.target.value) })}>
            <option value={0}>Sin límite</option>
            <option value={3}>3 minutos (rápido)</option>
            <option value={10}>10 minutos (trayecto corto)</option>
            <option value={15}>15 minutos</option>
            <option value={20}>20 minutos</option>
          </select>
        </label>
        <label>
          Volumen de las voces
          <input type="range" min={0.2} max={1} step={0.05} value={s.voiceVol} onChange={(e) => update({ voiceVol: Number(e.target.value) })} />
        </label>
        <label>
          Volumen del aviso y el ritmo
          <input type="range" min={0} max={1} step={0.05} value={s.fxVol} onChange={(e) => update({ fxVol: Number(e.target.value) })} />
        </label>
        <label className="check">
          <input type="checkbox" checked={s.haptics} onChange={(e) => update({ haptics: e.target.checked })} /> Vibrar en los golpes fuertes del ritmo
        </label>
        <label className="check">
          <input type="checkbox" checked={s.sunlight} onChange={(e) => update({ sunlight: e.target.checked })} /> Alto contraste (para la calle con sol)
        </label>
        <label className="check">
          <input type="checkbox" checked={s.readable} onChange={(e) => update({ readable: e.target.checked })} /> Letra más fácil de leer
        </label>
        <p className="note">
          <a href="/sound-check">Probar auriculares y micrófono →</a>
        </p>
        <label className="check">
          <input type="checkbox" checked={s.keepTake} onChange={(e) => update({ keepTake: e.target.checked })} /> Guardar mi última respuesta para escucharla (solo en este móvil)
        </label>
        <p className="note">
          Tiempo para pensar ajustado a ti: ×{s.pace || 1}{" "}
          {(s.pace || 1) !== 1 && (
            <button className="btn ghost" onClick={() => update({ pace: 1 })}>
              Volver a ×1
            </button>
          )}
        </p>
        <label className="check">
          <input type="checkbox" checked={s.share} onChange={(e) => update({ share: e.target.checked })} /> Compartir mis notas (sin audio ni nombre) para mejorar el curso
        </label>
        <details>
          <summary className="note">¿Qué se envía exactamente?</summary>
          <pre>{JSON.stringify({ device: "un número al azar de este móvil", lessonId: lesson.id, segmentId: "p03", scores: { accuracy: 82, completeness: 90, flow: 76, rhythm: null, overall: 83 }, timing: { ms: 2100, wordsPerSec: 2.9, pauses: 0 }, flags: [{ tag: "e-before-s" }], kind: "prompt" }, null, 2)}</pre>
          <p className="note">Nunca tu voz, nunca tus palabras, nunca tu nombre. El número al azar lo puedes cambiar en Mi progreso.</p>
        </details>
        {Object.keys(mastery).length > 0 && (
          <p className="note pl-pips" aria-label="Tus frases">
            {lesson.segments
              .filter((x) => x.kind === "prompt" && mastery[x.id])
              .map((x) => (
                <Pips key={x.id} m={mastery[x.id]} label={`${"es" in x ? x.es : x.id}: ${locked(mastery[x.id]!) ? 2 : mastery[x.id]!.hits >= 1 ? 1 : 0} / 2`} />
              ))}{" "}
            {lesson.segments.filter((x) => x.kind === "prompt" && mastery[x.id] && locked(mastery[x.id]!)).length} ●● · ● ○ una vez bien · ● ● bien también de memoria
          </p>
        )}
        <ReportProblem lessonId={lesson.id} segmentId={lesson.segments[i]?.id} score={last?.scores.overall} />
      </details>
    </div>
  );
}

/** Key words only: the words that carry the meaning (four letters or more, or capitals), the small ones as dots. */
function keyWords(en: string): string {
  return en
    .split(/\s+/)
    .map((w) => (w.replace(/[^a-zA-Z']/g, "").length >= 4 || /[A-Z]{2,}/.test(w) ? w : "·"))
    .join(" ")
    .replace(/(· )+·/g, "…");
}

/** The cool-down: every model line Ana says in the lesson, one after another, nothing to answer. */
function coolDown(l: Lesson): Segment[] {
  const out: Segment[] = [];
  for (const x of l.segments) {
    if (x.kind === "say" && x.voice === "a") out.push(x);
    if (x.kind === "prompt") out.push({ id: x.id, kind: "say", voice: "a", lang: "en", text: (x.answers.find((a) => !a.street) || x.answers[0]!).text });
  }
  return out;
}

const FREE_SCENE: Record<string, string> = { l04: "cafe", l08: "tube", l12: "pub", "pack-housing": "flat" };

/** Where to start, from the six placement answers. */
function PlacementResult() {
  const r = placement(loadAttempts());
  const target = `l0${r.module}`;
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
            : "Vas muy bien. Empieza en el módulo 9, y prueba los laboratorios de oído en Práctica."}
      </p>
      <p>
        <a className="btn" href={`/lesson/${target}`}>
          ▶ Ir al módulo {r.module}
        </a>
      </p>
    </section>
  );
}

function CheckpointResult({ id }: { id: string }) {
  const all = loadAttempts();
  const r = checkpoint(all, id);
  // Weekly and monthly tests: against the last one of the same kind.
  const past = isPeriodic(id) ? history(all, id.slice(0, 2) as "wk" | "mo").filter((x) => x.id !== id) : [];
  const prev = past[past.length - 1];
  return (
    <section className="card">
      <h3>{r.passed ? "¡Prueba superada!" : "Casi: repítela cuando quieras"}</h3>
      <p>
        {r.score}% de media en {r.tries} respuestas (hace falta un 70%).
      </p>
      {prev && (
        <p className="flag">
          {r.score - prev.score >= 0 ? "+" : ""}
          {r.score - prev.score} puntos frente a {id.startsWith("wk") ? "la semana" : "el mes"} anterior ({prev.score}%).
        </p>
      )}
      <p className="note">
        <a href="/results">Ver y escuchar mis resultados →</a>
      </p>
      <p className="note">Tu radar de preparación para Londres está en Mi progreso.</p>
    </section>
  );
}

/** Why the misses happened in this lesson: fast speech, a Spanish habit, rhythm, or words and meaning. */
function WhyMissed({ lessonId }: { lessonId: string }) {
  const sum = missSummary(loadAttempts().filter((a) => a.lessonId === lessonId));
  if (!sum.length) return null;
  const top = sum[0]!;
  return (
    <section className="card">
      <h3>¿Por qué fallé?</h3>
      <p>
        {sum.map((x) => `${MISS_ES[x.reason].title}: ${x.count}`).join(" · ")}
      </p>
      <p className="note">{MISS_ES[top.reason].tip}</p>
    </section>
  );
}

