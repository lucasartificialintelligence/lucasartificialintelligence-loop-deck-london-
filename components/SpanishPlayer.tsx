"use client";
import { goodEnough } from "@/lib/good-enough";
import "@/styles/feat-cold.css";
import "@/styles/feat-alpha.css";
/**
 * The player for the English → Spanish track (lib/spanish.ts). The Guide speaks English; you answer in Spanish, out
 * loud; the phone listens in Spanish (es-ES), scores the words and names any trap; then you hear the Spanish said
 * properly. Drilled the lib/drill.ts way: your first answer to the English cue is from memory. Clean (85+): a ding and a
 * green flash, no words, next. Otherwise one short cue on screen, the Spanish said properly, and one retry. Two clean
 * hits lock a phrase in (● ●); the last minute is a quick round from memory for anything not locked in yet. "Other ways
 * to say it" are shown, and heard only if you tap. Without speech recognition (some browsers), you grade yourself after
 * hearing the model. Loop Deck keeps no recordings; only scores are kept, on this device (the browser's own speech
 * service turns the voice into words, and may do that on its servers).
 */
import { useEffect, useRef, useState } from "react";
import type { EsLesson, EsPrompt, EsResult } from "@/lib/spanish";
import { feedbackEs, gradeEs, whyNotYet, type EsAttempt } from "@/lib/spanish";
import { lockedIn, readSkipLocked, saveSkipLocked } from "@/lib/report-extras";
import { missedBit } from "@/lib/missed";
import { audioSession, canRecognise, isMobile, listen, primeMic, releaseMic } from "@/lib/listen";
import { playStem, warmVoice } from "@/lib/audio";
import { isEcho } from "@/lib/echo";
import { chime, ding, speak, wait } from "@/lib/audio";
import { successCue } from "@/lib/success";
import { addCards } from "@/lib/review";
import RepairBank, { LearningBanner } from "@/components/RepairBank";
import { PHRASE, count, cue, fresh, locked, tierOf, voiceCommand, wrapPick, type Mastery, type Rep, type Tier } from "@/lib/drill";
import Pips from "./Pips";
import SaveOffline from "./SaveOffline";
import VoicePicker from "./VoicePicker";
import { noteTrouble } from "@/lib/trouble";
import { keepAwake } from "@/lib/awake";
import MicCheck from "./MicCheck";

const KEY = "loopdeck.es.attempts";
type Row = { id: string; cue: string; result: EsResult | null; self?: number };

function saveAttempt(a: EsAttempt) {
  try {
    const all = JSON.parse(localStorage.getItem(KEY) || "[]") as EsAttempt[];
    localStorage.setItem(KEY, JSON.stringify([...all, a].slice(-2000)));
  } catch {
    /* private mode */
  }
}
export function loadEsAttempts(): EsAttempt[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]") as EsAttempt[];
  } catch {
    return [];
  }
}

export default function SpanishPlayer({ lesson }: { lesson: EsLesson }) {
  const [running, setRunning] = useState(false);
  const [line, setLine] = useState<{ en?: string; es?: string } | null>(null);
  const [rows, setRows] = useState<Row[]>([]);
  const [status, setStatus] = useState("");
  const [selfGrade, setSelfGrade] = useState<((n: number) => void) | null>(null);
  const [done, setDone] = useState(false);
  const ctl = useRef<AbortController | null>(null);
  const [speed, setSpeed] = useState(0.85);
  const [ways, setWays] = useState<{ label: string; text: string }[]>([]);
  const [mastery, setMastery] = useState<Record<string, Mastery>>({});
  const [cueLine, setCueLine] = useState("");
  const [flash, setFlash] = useState(0);
  const [wrapping, setWrapping] = useState(false);
  const mRef = useRef<Record<string, Mastery>>({});
  const bestRef = useRef<Record<string, number>>({});
  // "Hear them": the other ways, played before the next line (never over your answer).
  const hearWays = useRef<{ label: string; text: string }[] | null>(null);

  useEffect(() => () => ctl.current?.abort(), []);
  // Step by step or hands-free (18 Dec, the owner's screenshot: "it races ahead"). On a computer it waits for you after
  // every answer (Next or Try again); on a phone it flows hands-free. Either way, it's your choice, remembered here.
  const [mode, setMode] = useState<"step" | "free">("step");
  useEffect(() => {
    try {
      const m = localStorage.getItem("loopdeck.es.mode");
      setMode(m === "step" || m === "free" ? m : isMobile() ? "free" : "step");
    } catch {
      setMode(isMobile() ? "free" : "step");
    }
  }, []);
  const pickMode = (m: "step" | "free") => {
    setMode(m);
    modeRef.current = m;
    try {
      localStorage.setItem("loopdeck.es.mode", m);
    } catch {
      /* private mode */
    }
  };
  // Quiet (28 Dec): on a crowded bus or train, no mic. Say it in your head or under your breath, hear the model, mark yourself.
  const [quiet, setQuiet] = useState(false);
  const quietRef = useRef(false);
  useEffect(() => {
    try {
      const v = localStorage.getItem("loopdeck.es.quiet") === "1";
      setQuiet(v);
      quietRef.current = v;
    } catch {
      /* private mode */
    }
  }, []);
  const toggleQuiet = () => {
    const v = !quietRef.current;
    quietRef.current = v;
    setQuiet(v);
    try {
      localStorage.setItem("loopdeck.es.quiet", v ? "1" : "0");
    } catch {
      /* private mode */
    }
  };
  const modeRef = useRef<"step" | "free">("step");
  useEffect(() => void (modeRef.current = mode), [mode]);
  // What's happening right now, in one pill: the app talking (mic off), your turn (mic on), or waiting for you.
  const [phase, setPhase] = useState<"" | "prep" | "listen" | "speak" | "wait">("");
  const [gate, setGate] = useState<((v: "next" | "again") => void) | null>(null);
  const waitForYou = (signal: AbortSignal) =>
    new Promise<"next" | "again">((res, rej) => {
      setPhase("wait");
      setGate(() => (v: "next" | "again") => (setGate(null), setPhase(""), res(v)));
      signal.addEventListener("abort", () => (setGate(null), rej(new DOMException("stopped", "AbortError"))), { once: true });
    });
  const gateRef = useRef<typeof gate>(null);
  useEffect(() => void (gateRef.current = gate), [gate]);

  const lastSaid = useRef("");
  // A blocked or missing microphone used to end the lesson silently (the error looked like Stop). Now it says so and
  // the rest of the lesson is "say it, then grade yourself".
  const micDead = useRef(false);
  const [micNote, setMicNote] = useState("");
  const hearEs = (o: Parameters<typeof listen>[0]) =>
    listen(o).catch((e: unknown) => {
      if (o.signal.aborted) throw e;
      const name = (e as { name?: string })?.name;
      return { text: "", alts: [] as string[], error: name === "NotAllowedError" || name === "SecurityError" ? "not-allowed" : "audio-capture" } as unknown as Awaited<ReturnType<typeof listen>>;
    });
  // Until the device's voice has actually started once, say so (18 Dec): a calm "getting the voice ready" instead of a
  // page that seems frozen.
  const voiceUp = useRef(false);
  useEffect(() => warmVoice("es"), []);
  // 27 Dec (growth #11): real recordings, where the owner has recorded a line in the studio, by the line's text.
  const recorded = useRef<Map<string, string>>(new Map());
  useEffect(() => {
    let gone = false;
    void fetch(`/api/stems?lesson=${encodeURIComponent(lesson.id)}`)
      .then((r) => (r.ok ? r.json() : { stems: {} }))
      .then((j: { stems?: Record<string, string> }) => {
        if (gone || !j.stems) return;
        const m = new Map<string, string>();
        for (const seg of lesson.segments) {
          const url = j.stems[seg.id];
          if (url) m.set(seg.kind === "say" ? seg.text : seg.answers[0]!, url);
        }
        recorded.current = m;
      })
      .catch(() => {});
    return () => {
      gone = true;
    };
  }, [lesson]);
  const say = async (text: string, lang: "en" | "es", signal: AbortSignal, rate = speed) => {
    lastSaid.current = text;
    setPhase(voiceUp.current ? "listen" : "prep");
    setLine(lang === "en" ? { en: text } : { es: text });
    const stem = recorded.current.get(text);
    if (stem) {
      voiceUp.current = true;
      setPhase("listen");
      try {
        await playStem(stem, { rate, signal });
        await wait(250, signal);
        return;
      } catch {
        if (signal.aborted) return;
        // A recording that won't play falls back to the device voice.
      }
    }
    await speak(text, { lang, voice: lang === "en" ? "guide" : "a", flavour: "spain", rate, signal, onStart: () => ((voiceUp.current = true), setPhase("listen")) });
    // A device whose voice never starts (no voices, or an error) still moves on: never stuck on "getting ready".
    voiceUp.current = true;
    await wait(250, signal);
  };

  const askSelf = () =>
    new Promise<number>((resolve) => {
      setSelfGrade(() => (n: number) => {
        setSelfGrade(null);
        resolve(n);
      });
    });

  /** Clean, nearly, or not yet. A trap (a false friend, a wrong gender…) is never "clean", whatever the words score. */
  const tierFor = (r: EsResult): Tier => (!r.heard ? "miss" : r.traps.length ? (r.score >= PHRASE.near ? "near" : "miss") : tierOf(r.score));
  const mark = (id: string, tier: Tier, rep: Rep) => {
    const m = count(mRef.current[id] ?? fresh(), tier, rep);
    mRef.current = { ...mRef.current, [id]: m };
    setMastery(mRef.current);
  };

  /** `wrap`: the quick round from memory at the end — the cue only, one go, no retry. */
  const turn = async (p: EsPrompt, signal: AbortSignal, wrap = false) => {
    setWays([]);
    (setCueLine(""), setWhy(""));
    if (p.tip && !wrap) await say(p.tip, "en", signal);
    await say(p.cue, "en", signal);
    const recognise = canRecognise() && !micDead.current && !quietRef.current;
    let result: EsResult | null = null;
    let commands = 0;
    for (let attempt = 0; attempt < (wrap ? 1 : 2); attempt++) {
      // The first answer to the English cue is from memory; a retry right after hearing the Spanish is a heard rep.
      const rep: Rep = attempt === 0 ? "recall" : "guided";
      if (recognise) {
        setStatus("");
        audioSession("play-and-record");
        let heard = await (async () => {
          setPhase("speak");
          chime();
          return hearEs({ ms: ((p.think ?? 4) + 6) * 1000, signal, lang: "es-ES", expect: p.answers[0]!.split(/\s+/).length });
        })();
        // The app heard its own voice (laptop speakers): not your answer. Listen again, once, and say why.
        if (heard.text && isEcho(heard.text, lastSaid.current, p.answers[0]!, "es")) {
          setStatus("That was the app's own voice coming back through the speakers. Earphones help. Your turn again:");
          setPhase("speak");
          chime();
          heard = await hearEs({ ms: ((p.think ?? 4) + 6) * 1000, signal, lang: "es-ES", expect: p.answers[0]!.split(/\s+/).length });
          setStatus("");
          if (isEcho(heard.text, lastSaid.current, p.answers[0]!, "es")) heard = { ...heard, text: "", alts: [] };
        }
        audioSession("playback");
        setPhase("");
        if (heard.error === "not-allowed" || heard.error === "audio-capture" || heard.error === "service-not-allowed") {
          micDead.current = true;
          setMicNote(heard.error === "audio-capture" ? "No microphone found, or another app is using it. For now: say it out loud, then grade yourself." : "The microphone is blocked for this site. Allow it in your browser settings. For now: say it out loud, then grade yourself.");
          // This line again, the say-it-then-tap way.
          return turn(p, signal, wrap);
        }
        const r = gradeEs(p, [heard.text, ...heard.alts]);
        // "Again", "slower", "skip" (18 Dec, as on the English course): never scored, at most three per line.
        const cmd = r.score < PHRASE.near && commands < 3 ? voiceCommand(heard.text) : null;
        if (cmd === "skip") {
          setRows((xs) => xs.filter((x) => x.id !== p.id));
          return;
        }
        if (cmd) {
          commands++;
          attempt--;
          await say(p.cue, "en", signal, cmd === "slower" ? 0.7 : speed);
          continue;
        }
        if (!result || r.score > result.score) result = r;
        bestRef.current[p.id] = Math.max(bestRef.current[p.id] ?? 0, r.score);
        setRows((xs) => [...xs.filter((x) => x.id !== p.id), { id: p.id, cue: p.cue, result }]);
        const tier = tierFor(r);
        mark(p.id, tier, rep);
        if (tier === "clean") {
          // No words: a ding, a flash, and the next line. Other ways are shown; heard only on a tap. (1 Jan: or the
          // learner's choice: a short "Bien", or nothing.)
          successCue("es");
          setFlash((f) => f + 1);
          (setCueLine(""), setWhy(""));
          if (p.ways?.length) setWays(p.ways);
          await wait(500, signal);
          break;
        }
        // One short cue on screen, the Spanish said properly (slower after a miss), then straight back to you.
        setCueLine(cue(feedbackEs(r)));
        setWhy(whyNotYet(r));
        await say(r.target, "es", signal, tier === "miss" ? 0.85 : speed);
      } else {
        setStatus(quietRef.current ? "Say it to yourself, then listen." : "Say it out loud, then listen.");
        await wait(((p.think ?? 4) + 3) * 1000, signal);
        await say(p.answers[0]!, "es", signal);
        setStatus("How did yours sound?");
        const n = await askSelf();
        setStatus("");
        mark(p.id, tierOf(n), rep);
        bestRef.current[p.id] = Math.max(bestRef.current[p.id] ?? 0, n);
        setRows((xs) => [...xs.filter((x) => x.id !== p.id), { id: p.id, cue: p.cue, result: null, self: n }]);
        saveAttempt({ lessonId: lesson.id, promptId: p.id, score: n, at: new Date().toISOString(), traps: [] });
        // 1 Jan (#25): your own marks count. «Almost» and «Again» put the line in your review and your weak spots.
        if (n < 90) addCards([{ course: "es", prompt: p.cue, model: p.answers[0]!, from: lesson.title, href: `/spanish/${lesson.id}`, src: "quick" }], { again: n < 60 });
        return;
      }
    }
    // Just this bit (20 Dec): mostly right after the retry, but one or two words still off. Those words alone, slowly,
    // then you. Practice only: it isn't scored or saved.
    if (result && !wrap && recognise && !micDead.current && tierFor(result) !== "clean" && result.score >= 40) {
      const bit = missedBit(result.words);
      if (bit) {
        setCueLine(`Just this bit: ${bit}`);
        await say(bit, "es", signal, 0.75);
        audioSession("play-and-record");
        setPhase("speak");
        chime();
        const h = await hearEs({ ms: 6000, signal, lang: "es-ES", expect: bit.split(/\s+/).length });
        audioSession("playback");
        setPhase("");
        const b = gradeEs({ ...p, answers: [bit] }, [h.text, ...h.alts]);
        if (tierFor(b) === "clean") {
          ding();
          setFlash((f) => f + 1);
        } else if (h.text) await say(bit, "es", signal, 0.75);
        (setCueLine(""), setWhy(""));
      }
    }
    if (result) saveAttempt({ lessonId: lesson.id, promptId: p.id, score: result.score, at: new Date().toISOString(), traps: result.traps.map((t) => t.tag) });
    // In the warm-up, prompts carry their home lesson in the id ("es10-p02"), so improving there clears the original.
    const [lid, pid] = lesson.id === "review" ? (p.id.split("-") as [string, string]) : [lesson.id, p.id];
    if (result && result.heard) noteTrouble({ key: `phrase:es:${lid}:${pid}`, kind: "phrase", lang: "es", label: p.answers[0]!, href: `/spanish/${lid}`, lessonId: lid, promptId: pid }, result.score);
  };

  const playWays = async (signal: AbortSignal) => {
    const w = hearWays.current;
    hearWays.current = null;
    if (!w) return;
    for (const x of w) await say(x.text, "es", signal);
  };

  // Pick up at the exact line (28 Dec, as on the English course): the line you stopped on, kept on this device.
  const RESUME = `loopdeck.resume.es.${lesson.id}`;
  const [resumeAt, setResumeAt] = useState(0);
  useEffect(() => {
    try {
      const n = Number(localStorage.getItem(RESUME) || 0);
      setResumeAt(n > 0 && n < lesson.segments.length ? n : 0);
    } catch {
      /* private mode */
    }
  }, [RESUME, lesson.segments.length]);
  const savePlace = (n: number) => {
    try {
      if (n > 0 && n < lesson.segments.length) localStorage.setItem(RESUME, String(n));
      else localStorage.removeItem(RESUME);
    } catch {
      /* private mode */
    }
  };
  const [why, setWhy] = useState("");
  // Lines already locked in (last two answers clean): skipped when you replay, if you like; your review still has them.
  const [lockedSet, setLockedSet] = useState<Set<string>>(new Set());
  const [skipLocked, setSkipLocked] = useState(true);
  const skipRef = useRef(true);
  useEffect(() => {
    setLockedSet(lockedIn("es", lesson.id));
    const v = readSkipLocked();
    setSkipLocked(v);
    skipRef.current = v;
  }, [lesson.id]);
  const nPrompts = lesson.segments.filter((x) => x.kind !== "say").length;
  const canSkip = lockedSet.size > 0 && lockedSet.size < nPrompts;

  const start = async (from = 0) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    setRunning(true);
    setDone(false);
    const wake = keepAwake(() => stop());
    setRows([]);
    micDead.current = false;
    void primeMic();
    setMicNote("");
    mRef.current = {};
    bestRef.current = {};
    setMastery({});
    setWrapping(false);
    try {
      // A line you missed comes back two lines later, once, from memory (28 Dec; the English course does this too).
      const soon: { p: EsPrompt; due: number }[] = [];
      let promptN = 0;
      for (let i = from; i < lesson.segments.length; i++) {
        const seg = lesson.segments[i]!;
        if (c.signal.aborted) break;
        if (skipRef.current && canSkip && seg.kind !== "say" && lockedSet.has(seg.id)) continue;
        savePlace(i);
        await playWays(c.signal);
        if (seg.kind === "say") await say(seg.text, seg.lang, c.signal, seg.rate ?? speed);
        else {
          for (;;) {
            await turn(seg, c.signal);
            if (modeRef.current !== "step") break;
            // Step by step: nothing moves on until you say so.
            if ((await waitForYou(c.signal)) === "next") break;
          }
          promptN++;
          if ((bestRef.current[seg.id] ?? 0) < PHRASE.near && !soon.some((x) => x.p.id === seg.id)) soon.push({ p: seg, due: promptN + 2 });
          const back = soon.find((x) => x.due === promptN);
          if (back && !c.signal.aborted) {
            await say("Back to this one.", "en", c.signal, 1);
            await turn(back.p, c.signal, true);
          }
        }
      }
      savePlace(0);
      setResumeAt(0);
      await playWays(c.signal);
      // The last minute: up to three phrases not locked in yet, from memory, so you leave on a win.
      const prompts = lesson.segments.filter((x): x is EsPrompt => x.kind !== "say");
      const again = wrapPick(prompts.map((p) => ({ item: p, m: mRef.current[p.id] ?? fresh(), best: bestRef.current[p.id] ?? 0 })), 3);
      if (again.length && !c.signal.aborted) {
        setWrapping(true);
        setWays([]);
        await say("Quick recall, from memory.", "en", c.signal, 1);
        for (const p of again) await turn(p, c.signal, true);
        setWrapping(false);
      }
      if (!c.signal.aborted) setDone(true);
    } catch {
      /* stopped */
    } finally {
      wake();
      releaseMic();
      setPhase("");
      setGate(null);
      setRunning(false);
      setStatus("");
      setLine(null);
      (setCueLine(""), setWhy(""));
      setWrapping(false);
    }
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space" || (e.target as HTMLElement)?.closest?.("input, textarea, select, button")) return;
      if (gateRef.current) (e.preventDefault(), gateRef.current("next"));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const stop = () => {
    ctl.current?.abort();
    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();
  };

  const scored = rows.map((r) => r.result?.score ?? r.self ?? 0);
  const avg = scored.length ? Math.round(scored.reduce((a, b) => a + b, 0) / scored.length) : null;
  const lockedN = rows.filter((r) => mastery[r.id] && locked(mastery[r.id]!)).length;
  return (
    <div lang="en" translate="no">
      <LearningBanner learn="es" />
      <RepairBank learn="es" />
      {!running && !rows.length && <MicCheck ui="en" lang="es-ES" />}
      {!running && <SaveOffline lessonId={lesson.id} href={`/spanish/${lesson.id}`} />}
      {running && canRecognise() && <p className="note">Lost? Say «again», «slower» or «skip» when it's your turn.</p>}
      <div className="row es-mode" role="radiogroup" aria-label="How it moves on">
        <button role="radio" aria-checked={mode === "step"} className={`rp-chip small ${mode === "step" ? "on" : ""}`} onClick={() => pickMode("step")}>
          👆 Step by step: wait for me
        </button>
        <button role="radio" aria-checked={mode === "free"} className={`rp-chip small ${mode === "free" ? "on" : ""}`} onClick={() => pickMode("free")}>
          🎧 Hands-free: keep going
        </button>
        <button role="switch" aria-checked={quiet} className={`rp-chip small ${quiet ? "on" : ""}`} onClick={toggleQuiet} title="No mic: say it to yourself, hear the model, mark how it went">
          🤫 Quiet: no mic
        </button>
      </div>
      {!running && canSkip && (
        <div className="row es-mode">
          <button
            role="switch"
            aria-checked={skipLocked}
            className={`rp-chip small ${skipLocked ? "on" : ""}`}
            onClick={() => {
              const v = !skipLocked;
              setSkipLocked(v);
              skipRef.current = v;
              saveSkipLocked(v);
            }}
          >
            ⏭ Skip the {lockedSet.size} {lockedSet.size === 1 ? "line" : "lines"} you've locked in
          </button>
          <span className="note">They still come back in your review.</span>
        </div>
      )}
      {quiet && <p className="note">Quiet mode: say each answer in your head or under your breath, hear the model, then mark how it went. Nothing is listened to.</p>}
      <div className="row" style={{ alignItems: "center", gap: 12 }}>
        {running ? (
          <button className="btn" onClick={stop}>
            ■ Stop
          </button>
        ) : (
          <>
            {resumeAt > 0 && !rows.length && (
              <button className="btn" onClick={() => void start(resumeAt)}>
                ▶ Pick up at line {resumeAt + 1}
              </button>
            )}
            <button className={resumeAt > 0 && !rows.length ? "btn ghost" : "btn"} onClick={() => void start()}>
              ▶ {rows.length || resumeAt > 0 ? "Start from the beginning" : "Start"}
            </button>
          </>
        )}
        <VoicePicker lang="es" role="model" label="Spanish voice" auto="Automatic" sample="Hola, ¿qué tal?" />
        <VoicePicker lang="en" role="guide" label="Guide's voice" auto="Automatic" sample="Hello, I'm your guide." />
        <label className="note">
          Speed{" "}
          <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
            <option value={0.7}>0.7× slow</option>
            <option value={0.85}>0.85×</option>
            <option value={1}>1×</option>
            <option value={1.15}>1.15×</option>
          </select>
        </label>
      </div>
      {!running && !rows.length && (
        <ol className="es-steps note">
          <li>Listen to the English (the mic is off).</li>
          <li>When the pill turns green 🎙️, say it in Spanish, out loud.</li>
          <li>{mode === "step" ? "See your score, then tap Next (or press Space)." : "It moves on by itself: hands-free."}</li>
        </ol>
      )}
      {running && phase && (
        <p className={`es-pill es-pill-${phase}`} aria-live="polite">
          {phase === "prep" ? (
            <>
              ⏳ Getting the voice ready<span className="es-dots" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span>
            </>
          ) : phase === "listen" ? "🔊 Listen… (mic off)" : phase === "speak" ? "🎙️ Your turn: speak now" : "✅ Done: tap Next when you're ready"}
        </p>
      )}
      {gate && (
        <div className="row es-gate">
          <button className="btn" onClick={() => gate("next")}>
            Next →
          </button>
          <button className="btn ghost" onClick={() => gate("again")}>
            ↺ Try again
          </button>
        </div>
      )}
      {wrapping && <p className="alpha-rep recall">From memory</p>}
      {line && (
        <section key={flash} className={`card alpha-big${flash ? " flash" : ""}`} style={{ padding: 16, textAlign: "left" }} aria-live="polite">
          {line.en && <p style={{ fontSize: 20, margin: 0 }}>{line.en}</p>}
          {line.es && (
            <p lang="es" style={{ fontSize: 24, margin: 0, fontWeight: 700 }}>
              {line.es}
            </p>
          )}
        </section>
      )}
      {cueLine && <p className="alpha-cue">{cueLine}</p>}
      {cueLine && why && (
        <p className="why-not">
          <b>Why not yet?</b> {why}
        </p>
      )}
      {micNote && <p className="flag">🎙️ {micNote}</p>}
      {status && <p className="flag">{status}</p>}
      {ways.length > 0 && (
        <section className="card" lang="es">
          <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
            <small className="note" lang="en">
              Other ways to say it
            </small>
            <button className="btn ghost" lang="en" style={{ padding: "4px 10px", fontSize: 14 }} onClick={() => (hearWays.current = ways)}>
              🔊 Hear them
            </button>
          </div>
          {ways.map((w) => (
            <p key={w.text} style={{ margin: "4px 0" }}>
              <strong lang="en">{w.label}:</strong> {w.text}
            </p>
          ))}
        </section>
      )}
      {selfGrade && (
        <p className="note">✋ Self-marking: this phone can&apos;t score pronunciation here, so you judge your own answer. Nothing is scored by the phone.</p>
      )}
      {selfGrade && (
        <div className="row">
          <button className="btn" onClick={() => selfGrade(90)}>
            Nailed it
          </button>
          <button className="btn ghost" onClick={() => selfGrade(70)}>
            Almost
          </button>
          <button className="btn ghost" onClick={() => selfGrade(40)}>
            Again
          </button>
        </div>
      )}
      {done && avg !== null && (
        <section className="card">
          <strong className="bigstat">{avg}%</strong>
          <p className="note est-note">The phone's estimate, not a mark.</p>
          {goodEnough(avg, "en") && <p className="good-enough">{goodEnough(avg, "en")}</p>}
          <p>
            <strong>
              Locked in: {lockedN} of {rows.length}
            </strong>{" "}
            <span className="note">(two clean answers, one from memory)</span>
          </p>
          <p>
            Lesson done. {avg >= 80 ? "Excellent." : avg >= 60 ? "Good work: do it again tomorrow and watch it climb." : "A solid start: the second time is always easier."}
          </p>
        </section>
      )}
      {rows.length > 0 && (
        <section className="card">
          {rows.map((r) => (
            <div key={r.id} className="seg">
              <div>
                <div>
                  {r.cue}
                  <Pips m={mastery[r.id]} />
                </div>
                {r.result && (
                  <small lang="es">
                    {r.result.words.map((w, i) => (
                      <span key={i} style={{ color: w.status === "ok" ? "var(--ok)" : w.status === "near" ? "var(--near)" : "var(--bad)" }}>
                        {w.word}{" "}
                      </span>
                    ))}
                  </small>
                )}
                {r.result?.heard && <small className="note"> · heard: «{r.result.heard}»</small>}
                {r.result?.traps.map((t) => (
                  <small key={t.tag} className="flag" style={{ display: "block" }}>
                    ⚠ {t.fix}
                  </small>
                ))}
              </div>
              <strong>{r.result ? `${r.result.score}%` : r.self ? `${r.self}%` : ""}</strong>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
