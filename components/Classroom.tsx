"use client";
/**
 * Classroom (19 Dec): a drawn teacher talks through one lesson beat by beat, with a small board whose rows light up as
 * she mentions them. Put your hand up at any point: the lesson pauses, you ask out loud or type, and she answers from
 * her prepared answers (matched on your words, no AI, nothing sent), lighting up the row she's talking about. Then two
 * quick checks. The device's voices only; nothing recorded or stored but "done" on this device.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { chapterFor } from "@/content/chapters";

/** The mic, live: bars that move with how loud the phone hears you (the level only; nothing kept). */
function MicBars({ label }: { label: string }) {
  const box = useRef<HTMLSpanElement | null>(null);
  useEffect(
    () =>
      onMic((lv) => {
        const bars = box.current?.children;
        if (!bars) return;
        for (let k = 0; k < bars.length; k++) (bars[k] as HTMLElement).style.transform = `scaleY(${Math.min(1, 0.12 + lv * 10 * (0.55 + 0.45 * Math.abs(Math.sin(k * 1.3 + performance.now() / 120))))})`;
      }),
    [],
  );
  return (
    <span className="cls-mic" role="status">
      <span className="cls-mic-dot" aria-hidden>🎙️</span>
      <span className="cls-mic-bars" ref={box} aria-hidden>
        {Array.from({ length: 14 }, (_, k) => (
          <i key={k} />
        ))}
      </span>
      <b>{label}</b>
    </span>
  );
}
import ClassScene, { TEACHERS } from "./ClassScene";
import type { Pose } from "@/content/films";
import { speak, ding, chime } from "@/lib/audio";
import { addCards } from "@/lib/review";
import { whyNot } from "@/lib/why-not";
import SayYourOwn from "./SayYourOwn";
import { canRecognise, listen, micReason, primeMic, releaseMic } from "@/lib/listen";
import { matchFaq, parts, type Faq, type Lesson, rowFor, lessonsFor, groupOf, moreChecks, sayLines } from "@/content/classroom";
import { modelHits } from "@/lib/talk";
import { beatsOf } from "@/lib/syllables";
import { loadSettings } from "@/lib/store";
import { onMic } from "@/lib/audio";


const T = {
  en: {
    start: "▶ Start the lesson",
    pause: "⏸ Pause",
    resume: "▶ Carry on",
    again: "🔁 This bit again",
    next: "Next ⏭",
    speed: (r: number) => `${r < 1 ? "🐢" : r > 1 ? "🐇" : "🗣️"} ${r.toFixed(2).replace(/0$/, "")}×`,
    phases: ["Explain", "Ask", "Say it", "Check", "Recap"],
    sayH: "Say it yourself",
    sayIntro: "Hear Marta, then say it. The words the phone hears light up green.",
    sayOf: (k: number, n: number) => `Line ${k} of ${n}`,
    sayGo: "🎤 Say it",
    sayHear: "🔊 Hear it",
    saySlow: "🐢 Slowly",
    sayNextL: "Next line →",
    sayDone: (a: number, b: number) => `${a} of ${b} lines with every word heard`,
    toSay: "Next: say it yourself →",
    toCheck: "Next: the questions →",
    newEx: "New example",
    noRecSay: "This browser can't hear you here. Say each line out loud after Marta, then go on.",
    whichSide: "Which side is it?",
    spoken: (a: number, b: number) => `Speaking: ${a} of ${b} lines clear.`,
    stepMode: "👣 Stop after each step",
    cold: "Board hidden: answer from memory. It comes back after you answer.",
    hand: "✋ Raise your hand",
    askTitle: "Ask the teacher",
    askTip: "Ask out loud or type it, in English or Spanish.",
    talk: "🎙️ Ask out loud",
    listening: "Listening…",
    type: "…or type your question",
    send: "Ask",
    heard: "Heard:",
    sayAgainBtn: "🎤 Try again",
    slowly: "🐢 Slowly",
    moreQ: (n: number) => `More questions (${n})`,
    takeCheck: "✅ Take the quick check →",
    pinTalk: "talking",
    pinListen: "listening to you",
    pinThink: "thinking",
    orTap: "Or tap a question:",
    sayIt: (x: string) => `🎤 Try it aloud: ${x}`,
    sayNow: "Your turn: say it now…",
    sayHeard: "The phone heard:",
    sayGood: "Lovely! Every word came through.",
    saySome: "Nearly: the lit words came through. Tap the line on the board to hear it again.",
    sayNone: "Nothing came through that time. Try once more, a little closer to the phone.",
    sayNote: "The phone's estimate, not a mark.",
    sayKept: "Your take stays in this page's memory only: it's gone when you try again or leave.",
    sayNotKept: "Loop Deck keeps no recordings of your voice.",
    beatTitle: "Where the strong beat goes",
    beatTip: (w: string) => `Lean on the big part: ${w}.`,
    beatMark: "The little mark over the letter shows you where.",
    beatHonest: "The phone checks the words, not where your strong beat fell: listen to both and compare.",
    hearT: (n: string) => `🔊 Hear ${n}`,
    hearMe: "🔊 Hear me",
    noTr: "🙈 Hide the English",
    showTr: "👀 Show the English",
    noMatch: "I haven't got a prepared answer for that one, and I won't guess. Here's the short version of today's board:",
    nearest: "That one's on the board:",
    under: "Look under",
    anyQ: "Any questions before we try some? Ask me, out loud or typed, or tap one below.",
    replay: "🔁 Replay the explanation",
    tryQ: "Next: try a question →",
    checkIntro: (n: number) => `${n} quick questions, one at a time.`,
    qOf: (k: number, n: number) => `Question ${k} of ${n}`,
    nextQ: "Next question →",
    seeHow: "See how you did →",
    rightV: "✓ Correct",
    wrongV: "✕ Not quite",
    recapH: "How it went",
    score: (r: number, n: number) => `You got ${r} of ${n}.`,
    recapSay: (r: number, n: number) => (r === n ? `All ${n} right! Remember:` : `${r} of ${n}. Remember:`),
    missed: "Have another look at these:",
    retry: "🔁 Try the questions again",
    nextLesson: (x: string) => `Next lesson: ${x} →`,
    stepHeard: "heard",
    stepCheck: (k: number) => `Question ${k}`,
    story: (x: string) => `📖 Hear it in a story: ${x} →`,
    more: "➕ Another example",
    back: "↩ Back to the lesson",
    check: "✅ Quick check",
    checks: "Quick check",
    right: "✓ Yes!",
    wrong: "✗ Not this time.",
    done: "✓ Lesson done",
    restart: "▶ Start again",
    hear: "Tap a line to hear it.",
    honest: "Her answers are prepared ones, matched to your words: no AI, nothing sent or recorded.",
    noMic: "This browser can't hear you here: type your question instead.",
  },
  es: {
    start: "▶ Empezar la clase",
    pause: "⏸ Pausa",
    resume: "▶ Seguir",
    again: "🔁 Esto otra vez",
    next: "Siguiente ⏭",
    speed: (r: number) => `${r < 1 ? "🐢" : r > 1 ? "🐇" : "🗣️"} ${r.toFixed(2).replace(/0$/, "").replace(".", ",")}×`,
    phases: ["Explicación", "Preguntas", "Dilo tú", "Práctica", "Repaso"],
    sayH: "Dilo tú",
    sayIntro: "Escucha a Ellie y repítelo. Las palabras que oye el móvil se ponen en verde.",
    sayOf: (k: number, n: number) => `Frase ${k} de ${n}`,
    sayGo: "🎤 Dilo",
    sayHear: "🔊 Escuchar",
    saySlow: "🐢 Despacio",
    sayNextL: "Siguiente frase →",
    sayDone: (a: number, b: number) => `${a} de ${b} frases con todas las palabras oídas`,
    toSay: "Siguiente: dilo tú →",
    toCheck: "Siguiente: las preguntas →",
    newEx: "Ejemplo nuevo",
    noRecSay: "Aquí el navegador no te oye. Di cada frase en voz alta después de Ellie y sigue.",
    whichSide: "¿De qué lado es?",
    spoken: (a: number, b: number) => `Al hablar: ${a} de ${b} frases claras.`,
    stepMode: "👣 Parar tras cada paso",
    cold: "Pizarra oculta: responde de memoria. Vuelve cuando contestes.",
    hand: "✋ Levantar la mano",
    askTitle: "Pregunta a la profe",
    askTip: "Pregunta en voz alta o escríbelo, en español o en inglés.",
    talk: "🎙️ Preguntar en voz alta",
    listening: "Te escucho…",
    type: "…o escribe tu pregunta",
    send: "Preguntar",
    heard: "Oyó:",
    sayAgainBtn: "🎤 Otra vez",
    slowly: "🐢 Despacio",
    moreQ: (n: number) => `Más preguntas (${n})`,
    takeCheck: "✅ Hacer la comprobación →",
    pinTalk: "hablando",
    pinListen: "te escucha",
    pinThink: "pensando",
    orTap: "O toca una pregunta:",
    sayIt: (x: string) => `🎤 Dilo en voz alta: ${x}`,
    sayNow: "Te toca: dilo ahora…",
    sayHeard: "El móvil oyó:",
    sayGood: "¡Muy bien! Se oyeron todas las palabras.",
    saySome: "Casi: las palabras iluminadas se oyeron. Toca la frase en la pizarra para oírla otra vez.",
    sayNone: "Esta vez no se oyó nada. Prueba otra vez, un poco más cerca del móvil.",
    sayNote: "Es la estimación del móvil, no una nota.",
    sayKept: "Tu toma solo se queda en la memoria de esta página: desaparece al repetir o al salir.",
    sayNotKept: "Loop Deck no guarda grabaciones de tu voz.",
    beatTitle: "Dónde va la fuerza",
    beatTip: (w: string) => `Apóyate en la parte grande: ${w}.`,
    beatMark: "",
    beatHonest: "El móvil comprueba las palabras, no dónde pusiste la fuerza: escucha las dos y compara.",
    hearT: (n: string) => `🔊 Escuchar a ${n}`,
    hearMe: "🔊 Escucharme",
    noTr: "🙈 Ocultar el español",
    showTr: "👀 Mostrar el español",
    noMatch: "Para esa no tengo respuesta preparada, y no me la voy a inventar. Te resumo la pizarra de hoy:",
    nearest: "Eso está en la pizarra:",
    under: "Míralo en",
    anyQ: "¿Alguna pregunta antes de practicar? Pregúntame en voz alta o escribiendo, o toca una de abajo.",
    replay: "🔁 Repetir la explicación",
    tryQ: "Siguiente: a practicar →",
    checkIntro: (n: number) => `${n} preguntas rápidas, de una en una.`,
    qOf: (k: number, n: number) => `Pregunta ${k} de ${n}`,
    nextQ: "Siguiente pregunta →",
    seeHow: "Ver cómo te ha ido →",
    rightV: "✓ Correcto",
    wrongV: "✕ Casi",
    recapH: "Cómo te ha ido",
    score: (r: number, n: number) => `Has acertado ${r} de ${n}.`,
    recapSay: (r: number, n: number) => (r === n ? `¡Las ${n} bien! Recuerda:` : `${r} de ${n}. Recuerda:`),
    missed: "Échales otro vistazo:",
    retry: "🔁 Repetir las preguntas",
    nextLesson: (x: string) => `Siguiente clase: ${x} →`,
    stepHeard: "oído",
    stepCheck: (k: number) => `Pregunta ${k}`,
    story: (x: string) => `📖 Escúchalo en una historia: ${x} →`,
    more: "➕ Otro ejemplo",
    back: "↩ Volver a la clase",
    check: "✅ Comprobación rápida",
    checks: "Comprobación rápida",
    right: "✓ ¡Sí!",
    wrong: "✗ Esta vez no.",
    done: "✓ Clase hecha",
    restart: "▶ Empezar otra vez",
    hear: "Toca una frase para oírla.",
    honest: "Sus respuestas están preparadas y se eligen según tus palabras: sin IA, no se envía ni se graba nada.",
    noMic: "Aquí el navegador no te oye: escribe la pregunta.",
  },
};

const KEY = "loopdeck.classroom";
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function Classroom({ l }: { l: Lesson }) {
  const ui = l.lang === "es" ? "en" : "es";
  const t = T[ui];
  const teacher = TEACHERS[l.lang];
  // 20 Dec (the owner, via Gemini): explain first, then questions, then one check at a time, then a short recap.
  const [phase, setPhase] = useState<"ready" | "teaching" | "paused" | "questions" | "asking" | "answered" | "speak" | "checks" | "recap">("ready");
  const [cur, setCur] = useState(0);
  // 21 Dec: the lesson's own checks, then "which side is it?" for lines on the board and new examples.
  const checks = useMemo(() => [...l.checks, ...moreChecks(l)], [l]);
  const lines = useMemo(() => sayLines(l), [l]);
  const [si, setSi] = useState(0);
  const [said, setSaid] = useState<Record<number, string>>({});
  const [sayBusy, setSayBusy] = useState(false);
  const [sayLive, setSayLive] = useState("");
  const [stepByStep, setStepByStep] = useState(false);
  const stepRef = useRef(false);
  const explained = useRef(false);
  const [b, setB] = useState(0);
  const [show, setShow] = useState<string[]>([]);
  const [hl, setHl] = useState<string[]>([]);
  const [state, setState] = useState<"" | "speaking" | "listening">("");
  const [line, setLine] = useState("");
  // 21 Dec (the owner: "a million miles an hour"): calmer by default; three speeds, all of them teaching speeds.
  const [rate, setRate] = useState(0.9);
  const rateRef = useRef(0.9);
  const [heard, setHeard] = useState("");
  const [typed, setTyped] = useState("");
  const [faq, setFaq] = useState<Faq | null>(null);
  const [miss, setMiss] = useState(false);
  const [moreSaid, setMoreSaid] = useState(false);
  const [err, setErr] = useState("");
  const [ans, setAns] = useState<Record<number, number>>({});
  const [doneAt, setDoneAt] = useState<string | null>(null);
  const [rec, setRec] = useState(true);
  const [hearing, setHearing] = useState(false);
  const [mine, setMine] = useState<{ t: string; heard: string } | null>(null);
  const [tryingIt, setTryingIt] = useState(false);
  const [hideTr, setHideTr] = useState(false);
  const [allQs, setAllQs] = useState(false);
  const [offStage, setOffStage] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [myTake, setMyTake] = useState<string | null>(null);
  const takeUrl = useRef<string | null>(null);
  const [mayKeep, setMayKeep] = useState(false);
  const ctl = useRef<AbortController | null>(null);

  useEffect(() => {
    setRec(canRecognise());
    // Your own take, to compare with the teacher: only if "keep my last answer" is on, never in school mode.
    if (/[?&]check=1\b/.test(location.search)) setTimeout(() => toChecks(), 0);
    setMayKeep(loadSettings().keepTake && typeof MediaRecorder !== "undefined" && !/[?&]school=1\b/.test(location.search));
    try {
      setDoneAt((JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<string, string>)[l.id] ?? null);
    } catch {
      /* private mode */
    }
    return () => {
      ctl.current?.abort();
      if (takeUrl.current) URL.revokeObjectURL(takeUrl.current);
    };
  }, [l.id]);

  // When Marta and the board scroll out of view, a slim bar keeps them in sight: her state and the line that's lit.
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setOffStage(!e!.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const fresh = () => {
    ctl.current?.abort();
    const ac = new AbortController();
    ctl.current = ac;
    return ac;
  };

  /** The teacher says a line: her own language for the explaining, the language being learned for «…». */
  const say = async (text: string, signal: AbortSignal) => {
    setLine(text);
    setState("speaking");
    let last: string | null = null;
    for (const p of parts(text, l.lang)) {
      if (signal.aborted) break;
      // A short breath when she moves between explaining and the example, so each example stands out.
      if (last && last !== p.lang) await sleep(280);
      last = p.lang;
      await speak(p.t, { lang: p.lang, voice: "a", sex: "f", flavour: p.lang === "es" ? "spain" : "neutral", rate: rateRef.current, signal }).catch(() => {});
    }
    if (!signal.aborted) setState("");
  };

  const teach = async (from: number) => {
    const ac = fresh();
    setMine(null);
    setPhase("teaching");
    setFaq(null);
    setMiss(false);
    for (let k = from; k < l.beats.length; k++) {
      const beat = l.beats[k]!;
      setB(k);
      setShow(beat.show);
      setHl(beat.hl ?? []);
      await say(beat.say, ac.signal);
      if (ac.signal.aborted) return;
      await sleep(900);
      if (ac.signal.aborted) return;
      // Step by step: wait for "Next" after each part instead of carrying on.
      if (stepRef.current && k < l.beats.length - 1) {
        setPhase("paused");
        return;
      }
    }
    toQuestions(ac);
  };

  /** After the explanation: time for questions. Nothing is marked yet. */
  const toQuestions = (ac?: AbortController) => {
    const a = ac ?? fresh();
    explained.current = true;
    setPhase("questions");
    setShow(l.board.flatMap((c) => c.rows.map((r) => r.id)));
    setHl([]);
    setFaq(null);
    setMiss(false);
    setHeard("");
    void say(t.anyQ, a.signal);
  };

  /** "Say it" (21 Dec): each line, Marta first, then you; the phone's estimate of which words came through. */
  const toSpeak = (at = 0) => {
    fresh();
    setPhase("speak");
    setShow(l.board.flatMap((c) => c.rows.map((r) => r.id)));
    setSi(at);
    setSayLive("");
    const ln = lines[at];
    setHl(ln && !ln.id.startsWith("x") ? [ln.id] : []);
    if (ln) setTimeout(() => void hearLine(ln.t), 300);
  };
  const hearLine = (text: string, slow = false) => speak(text, { lang: l.lang, voice: "a", sex: "f", flavour: l.lang === "es" ? "spain" : "neutral", rate: slow ? 0.7 : rateRef.current, signal: fresh().signal }).catch(() => {});
  const sayLine = async (k: number) => {
    const ln = lines[k]!;
    const ac = fresh();
    setErr("");
    setSayBusy(true);
    setSayLive("");
    setState("listening");
    void primeMic();
    try {
      const h = await listen({ ms: 7000, signal: ac.signal, lang: l.lang === "es" ? "es-ES" : "en-GB", expect: ln.t.split(/\s+/).length, onWords: (w) => setSayLive(w) });
      if (ac.signal.aborted) return;
      if (h.error && ["not-allowed", "service-not-allowed", "audio-capture", "network"].includes(h.error)) setErr(micReason(h.error, ui));
      const heardIt = (h.text || "").trim();
      setSaid((x) => ({ ...x, [k]: heardIt }));
      const hits = heardIt ? modelHits(ln.t, heardIt) : [];
      if (hits.length && hits.every((w) => w.hit)) ding();
    } catch {
      if (!ac.signal.aborted) setErr(micReason("not-allowed", ui));
    } finally {
      releaseMic();
      setSayBusy(false);
      setState("");
    }
  };
  const clearLines = lines.filter((ln, k) => {
    const h = said[k] ? modelHits(ln.t, said[k]!) : [];
    return h.length > 0 && h.every((w) => w.hit);
  }).length;

  /** The board in one breath: each column's heading said in the language being learned, then what it's for. */
  const summary = () =>
    l.board
      .map((c) => {
        const [head, ...rest] = c.label.split(":");
        return rest.length ? `«${head!.trim()}»: ${rest.join(":").trim()}.` : `${c.label}.`;
      })
      .join(" ");

  const toChecks = (ac?: AbortController, at = 0) => {
    const a = ac ?? fresh();
    setPhase("checks");
    setShow(l.board.flatMap((c) => c.rows.map((r) => r.id)));
    setHl([]);
    setMine(null);
    if (at === 0) setAns({});
    setCur(at);
    if (at === 0) void say(t.checkIntro(checks.length), a.signal);
  };

  const right = checks.filter((c, n) => ans[n] === c.a).length;
  const toRecap = () => {
    const a = fresh();
    setPhase("recap");
    setShow(l.board.flatMap((c) => c.rows.map((r) => r.id)));
    setHl(l.board.map((c) => c.rows[0]!.id));
    void say(`${t.recapSay(right, checks.length)} ${summary()}`, a.signal);
    const at = new Date().toISOString();
    setDoneAt(at);
    chime();
    try {
      const all = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<string, string>;
      all[l.id] = at;
      localStorage.setItem(KEY, JSON.stringify(all));
    } catch {
      /* private mode */
    }
  };

  const pause = () => {
    ctl.current?.abort();
    setState("");
    setPhase("paused");
  };

  const raise = () => {
    ctl.current?.abort();
    setState("listening");
    setPhase("asking");
    setHeard("");
    setFaq(null);
    setMiss(false);
    setErr("");
    setAllQs(false);
    if (rec) setTimeout(() => void askOutLoud(), 0);
  };

  const answer = async (f: Faq | null, ac = fresh(), q = "") => {
    setPhase("answered");
    setFaq(f);
    setMoreSaid(false);
    setMiss(!f);
    if (!f) {
      // No prepared answer: point at the board line the question is about, or sum up the board. Never a guess.
      const near = q ? rowFor(l, q) : null;
      if (near) {
        setShow((s) => [...new Set([...s, near.row.id])]);
        setHl([near.row.id]);
        const [head, ...rest] = near.col.label.split(":");
        const what = rest.join(":").trim();
        await say(`${t.nearest} «${near.row.t}» ${near.row.tr} ${t.under} «${head!.trim()}»${what ? `: ${what}.` : "."}`, ac.signal);
        return;
      }
      setShow(l.board.flatMap((c) => c.rows.map((r) => r.id)));
      setHl(l.board.map((c) => c.rows[0]!.id));
      await say(`${t.noMatch} ${summary()}`, ac.signal);
      return;
    }
    setShow((s) => [...new Set([...s, ...f.hl])]);
    setHl(f.hl);
    await say(f.say, ac.signal);
  };

  const ask = (text: string) => {
    const q = text.trim();
    if (!q) return;
    setHeard(q);
    void answer(matchFaq(l, q), undefined, q);
  };

  const askOutLoud = async () => {
    const ac = fresh();
    setErr("");
    setState("listening");
    setHearing(true);
    void primeMic();
    let text = "";
    try {
      const h = await listen({ ms: 12000, signal: ac.signal, lang: ui === "en" ? "en-GB" : "es-ES", expect: 6, onWords: (w) => setHeard(w) });
      if (ac.signal.aborted) return;
      if (h.error && ["not-allowed", "service-not-allowed", "audio-capture", "network"].includes(h.error)) setErr(micReason(h.error, ui));
      text = (h.text || "").trim();
    } catch {
      if (!ac.signal.aborted) setErr(micReason("not-allowed", ui));
    } finally {
      releaseMic();
      setHearing(false);
    }
    setState("");
    if (text) {
      setHeard(text);
      await answer(matchFaq(l, text), ac, text);
    }
  };

  /** "Try it aloud": the line lit on the board, said by you; the phone shows which words came through. */
  const tryIt = async (text: string) => {
    const ac = fresh();
    if (phase === "teaching") setPhase("paused");
    setErr("");
    setMine({ t: text, heard: "" });
    if (takeUrl.current) URL.revokeObjectURL(takeUrl.current);
    takeUrl.current = null;
    setMyTake(null);
    setTryingIt(true);
    setState("listening");
    void primeMic();
    try {
      const h = await listen({ ms: 6000, signal: ac.signal, keepAudio: mayKeep, lang: l.lang === "es" ? "es-ES" : "en-GB", expect: text.split(/\s+/).length, onWords: (w) => setMine({ t: text, heard: w }) });
      if (ac.signal.aborted) return;
      if (h.blob && mayKeep) {
        takeUrl.current = URL.createObjectURL(h.blob);
        setMyTake(takeUrl.current);
      }
      if (h.error && ["not-allowed", "service-not-allowed", "audio-capture", "network"].includes(h.error)) setErr(micReason(h.error, ui));
      setMine({ t: text, heard: (h.text || "").trim() });
    } catch {
      if (!ac.signal.aborted) setErr(micReason("not-allowed", ui));
    } finally {
      releaseMic();
      setTryingIt(false);
      setState("");
    }
  };

  const sayMore = () => {
    if (!faq?.more) return;
    setMoreSaid(true);
    void say(faq.more, fresh().signal);
  };

  const hearRow = (text: string) => void speak(text, { lang: l.lang, voice: "a", sex: "f", flavour: l.lang === "es" ? "spain" : "neutral", rate: rateRef.current, signal: fresh().signal }).catch(() => {});

  const pick = (n: number, j: number) => {
    const next = { ...ans, [n]: j };
    setAns(next);
    const c = checks[n]!;
    setHl(c.hl);
    setShow((s) => [...new Set([...s, ...c.hl])]);
    if (j === c.a) ding();
    // 26 Dec (#5): a miss sends the lines it was about to the review queue, to say again later.
    else {
      const rows = l.board.flatMap((col) => col.rows).filter((r) => c.hl.includes(r.id));
      addCards(rows.map((r) => ({ course: l.lang, prompt: r.tr, model: r.t, from: l.title, href: `/classroom/${l.id}`, src: "class" as const })), { again: true });
    }
    void say(`${j === c.a ? t.rightV.slice(2) : t.wrongV.slice(2)}. ${j === c.a ? c.why : whyNot(c.o[j]!, ui, `«${c.o[c.a]}». ${c.why}`)}`, fresh().signal);
  };

  const restart = () => {
    setAns({});
    setCur(0);
    setB(0);
    void teach(0);
  };
  // The next lesson in the same tab, for the recap.
  const mates = lessonsFor(l.lang).filter((x) => groupOf(x) === groupOf(l));
  const story = chapterFor(l.id);
  const nextL = mates[(mates.findIndex((x) => x.id === l.id) + 1) % mates.length];

  // She points at the board while a line is lit up, thinks while you ask, waves before the lesson starts.
  const pose: Pose = phase === "ready" ? "wave" : phase === "asking" || state === "listening" ? "think" : state === "speaking" && hl.length ? "point-right" : phase === "answered" || phase === "recap" ? "nod" : "idle";
  const rowText = (id: string) => l.board.flatMap((c) => c.rows).find((r) => r.id === id)?.t;
  const target = hl.length ? rowText(hl[0]!) : undefined;
  const stepName = (k: number) => {
    const bt = l.beats[k]!;
    const id = bt.hl?.[0] ?? bt.show[bt.show.length - 1];
    return (id && rowText(id)) || `${k + 1}`;
  };
  // A cold check: while you answer, the board's lines are hidden, so it's memory, not reading.
  const cold = phase === "checks" && ans[cur] === undefined;
  const stage = phase === "ready" || phase === "teaching" || phase === "paused" ? 0 : phase === "speak" ? 2 : phase === "checks" ? 3 : phase === "recap" ? 4 : 1;
  const myHits = mine?.heard ? modelHits(mine.t, mine.heard) : null;
  const progress = phase === "checks" || phase === "recap" || phase === "questions" ? l.beats.length : phase === "ready" ? 0 : b + (state === "speaking" ? 0.5 : 1);

  return (
    <div className="cls">
      <ol className="cls-phases" aria-label="Lesson">
        {t.phases.map((name, k) => (
          <li key={name} className={k === stage ? "now" : k < stage ? "past" : ""} aria-current={k === stage ? "step" : undefined}>
            <span>{k + 1}</span> {name}
          </li>
        ))}
      </ol>
      {story && (
        <a className="cls-story" href={`/chapters/${story.id}`}>
          {t.story(story.title)}
        </a>
      )}
      <div ref={stageRef}>
      <ClassScene
        lang={l.lang}
        pose={pose}
        talking={state === "speaking"}
        label={`${teacher.name}, ${ui === "en" ? "your teacher" : "tu profe"}`}
        board={
          <div className={`cls-board ${hideTr ? "no-tr" : ""}`} aria-label="Board">
            {l.board.map((col) => (
              <div key={col.label} className="cls-col">
                {(() => {
                  // "tú: friends, family…" → a heading pill, with who it's for on its own line
                  const [head, ...rest] = col.label.split(":");
                  return (
                    <>
                      <h3>{rest.length ? head!.trim().toUpperCase() : col.label}</h3>
                      {rest.length > 0 && <p className="cls-col-who">{rest.join(":").trim()}</p>}
                    </>
                  );
                })()}
                {col.rows
                  .filter((r) => show.includes(r.id) && !cold)
                  .map((r) => (
                    <button key={r.id} className={`cls-row ${hl.includes(r.id) ? "hl" : ""}`} onClick={() => hearRow(r.t)} lang={l.lang}>
                      <b>{r.t}</b>
                      <small lang={ui}>{r.tr}</small>
                    </button>
                  ))}
              </div>
            ))}
            {phase === "ready" && <p className="cls-hint">{t.hear}</p>}
            {cold && <p className="cls-hint cls-cold">🙈 {t.cold}</p>}
          </div>
        }
      />
      </div>
      {/* where we are in the lesson: tap a step to go there */}
      {offStage && phase !== "ready" && (
        <div className="cls-pin" aria-hidden>
          <span className="cls-pin-face" style={{ background: teacher.jacket }}>
            {teacher.name[0]}
          </span>
          <span className="cls-pin-who">
            <b>{teacher.name}</b>
            <small>{state === "speaking" ? t.pinTalk : state === "listening" || hearing ? t.pinListen : phase === "asking" ? t.pinThink : ""}</small>
          </span>
          <span className="cls-pin-rows" lang={l.lang}>
            {hl.slice(0, 2).map((id) => {
              const col = l.board.find((c) => c.rows.some((r) => r.id === id));
              const r = col?.rows.find((x) => x.id === id);
              return r ? (
                <span key={id} className="cls-pin-row">
                  <i>{col!.label.split(":")[0]!.trim().toUpperCase()}</i> {r.t}
                </span>
              ) : null;
            })}
          </span>
        </div>
      )}
      <div className="cls-progress" aria-label={`${Math.min(b + 1, l.beats.length)}/${l.beats.length}`}>
        <span className="cls-who">
          <b>{teacher.name}</b> · {ui === "en" ? "your teacher" : "tu profe"}
        </span>
        <span className="cls-steps">
          {l.beats.map((_, k) => (
            <button key={k} className={`cls-step ${k < progress - 0.5 ? "heard" : ""} ${k === b && (phase === "teaching" || phase === "paused") ? "now" : ""}`} onClick={() => void teach(k)} title={stepName(k)} aria-label={`${k + 1}: ${stepName(k)}${k < progress - 0.5 ? ` (${t.stepHeard})` : ""}`}>
              <span lang={l.lang}>{stepName(k)}</span>
            </button>
          ))}
          {/* one pill per question: waiting, now, then ✓ or ✕, only ever from a marked answer */}
          {checks.map((c, n) => {
            const done = ans[n] !== undefined;
            const st = done ? (ans[n] === c.a ? "right" : "wrong") : phase === "checks" && cur === n ? "now" : "wait";
            return (
              <button key={`c${n}`} className={`cls-step check ${st}`} onClick={() => (phase === "checks" || phase === "recap" ? (setPhase("checks"), setCur(n)) : toChecks())} aria-label={`${t.stepCheck(n + 1)}${done ? (ans[n] === c.a ? " ✓" : " ✕") : ""}`} title={t.stepCheck(n + 1)}>
                <span>{st === "right" ? "✓" : st === "wrong" ? "✕" : "?"}</span>
              </button>
            );
          })}
        </span>
      </div>

      {/* what she's saying, below the picture */}
      {hearing && (
        <p className="cls-line listening">
          <MicBars label={heard ? `${t.listening} «${heard}»` : t.listening} />
        </p>
      )}
      {line && !hearing && (
        <p className="cls-line" aria-live="polite">
          {line.split(/(«[^»]+»)/).map((p, k) =>
            p.startsWith("«") ? (
              <span key={k} lang={l.lang} className="tl">
                {p.slice(1, -1)}
              </span>
            ) : (
              <span key={k}>{p}</span>
            ),
          )}
        </p>
      )}

      {(phase === "questions" || phase === "asking" || phase === "answered") && (
        <section className="cls-ask card">
          <h3>✋ {t.askTitle}</h3>
          {explained.current && (
            <div className="row cls-next">
              <button className="btn" onClick={() => toSpeak()}>
                {t.toSay}
              </button>
              <button className="btn ghost" onClick={() => toChecks()}>
                {t.tryQ}
              </button>
              <button className="btn ghost" onClick={() => void teach(0)}>
                {t.replay}
              </button>
            </div>
          )}
          <p className="note">{t.askTip}</p>
          <div className="row">
            {rec ? (
              <button className="btn dg-voice-first" onClick={() => void askOutLoud()} disabled={hearing}>
                {hearing ? t.listening : t.talk}
              </button>
            ) : (
              <p className="note">{t.noMic}</p>
            )}
          </div>
          {err && <p className="note">{err}</p>}
          <form
            className="dg-type"
            onSubmit={(e) => {
              e.preventDefault();
              ask(typed);
              setTyped("");
            }}
          >
            <input value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={t.type} aria-label={t.type} />
            <button className="btn ghost" disabled={!typed.trim()}>
              {t.send}
            </button>
          </form>
          {heard && (
            <p className="note">
              <small>{t.heard}</small> “{heard}”
            </p>
          )}
          {phase === "answered" && faq?.more && !moreSaid && (
            <div className="row">
              <button className="btn ghost" onClick={sayMore}>
                {t.more}
              </button>
            </div>
          )}
          {phase === "answered" && !explained.current && (
            <div className="row">
              <button className="btn ghost" onClick={() => toChecks()}>
                {t.takeCheck}
              </button>
            </div>
          )}
          <div className="dg-chiprow dg-help">
            <small>{t.orTap}</small>
            {(() => {
              const qs = l.faqs.filter((f) => (miss ? true : f.id !== faq?.id));
              const shown = allQs ? qs : qs.slice(0, phase === "questions" ? 3 : 4);
              return (
                <>
                  {shown.map((f) => (
                    <button key={f.id} className="dg-chip" onClick={() => (setHeard(f.ask), void answer(f, undefined, f.ask))}>
                      {f.ask}
                    </button>
                  ))}
                  {qs.length > shown.length && (
                    <button className="dg-chip ghost" onClick={() => setAllQs(true)}>
                      {t.moreQ(qs.length - shown.length)}
                    </button>
                  )}
                </>
              );
            })()}
          </div>
        </section>
      )}

      {mine && (
        <div className="cls-try" role="status">
          {tryingIt && <MicBars label={mine.heard ? `${t.sayHeard} «${mine.heard}»` : t.sayNow} />}
          <b lang={l.lang} className="cls-try-line">
            {myHits
              ? myHits.map((w, k) => (
                  <span key={k} className={w.hit ? "hit" : ""}>
                    {w.word}{" "}
                  </span>
                ))
              : mine.t}
          </b>
          {!tryingIt && (
            <>
              <small>{!myHits ? t.sayNone : myHits.every((w) => w.hit) ? t.sayGood : myHits.some((w) => w.hit) ? t.saySome : t.sayNone}</small>
              {l.lang === "es" && (() => {
                const words = beatsOf(mine.t).filter((w) => w.parts.length > 1);
                if (!words.length) return null;
                const show = (w: (typeof words)[number]) => w.parts.map((x, k) => (k === w.strong ? x.toUpperCase() : x)).join("·");
                return (
                  <div className="cls-beats">
                    <small className="cls-beats-h">{t.beatTitle}</small>
                    <div className="cls-beats-row" lang="es">
                      {words.map((w) => (
                        <span key={w.word} className="cls-beat-word">
                          {w.parts.map((x, k) => (
                            <i key={k} className={k === w.strong ? "strong" : ""}>
                              {k === w.strong ? x.toUpperCase() : x}
                            </i>
                          ))}
                        </span>
                      ))}
                    </div>
                    <small>
                      {t.beatTip(show(words[0]!))} {words.some((w) => w.marked) ? t.beatMark : ""}
                    </small>
                  </div>
                );
              })()}
              <div className="row cls-compare">
                <button className="btn ghost" onClick={() => hearRow(mine.t)} lang={l.lang}>
                  {t.hearT(teacher.name)}
                </button>
                <button className="btn ghost" onClick={() => void speak(mine.t, { lang: l.lang, voice: "a", sex: "f", flavour: l.lang === "es" ? "spain" : "neutral", rate: 0.7, signal: fresh().signal }).catch(() => {})} lang={l.lang}>
                  {t.slowly}
                </button>
                {myTake && (
                  <button className="btn ghost" onClick={() => void new Audio(myTake).play().catch(() => {})}>
                    {t.hearMe}
                  </button>
                )}
              </div>
              <small className="note">
                {l.lang === "es" ? `${t.beatHonest} ` : ""}
                {t.sayNote} {myTake ? t.sayKept : t.sayNotKept}
              </small>
            </>
          )}
        </div>
      )}

      <div className="cls-controls primary">
        {phase === "ready" && (
          <button className="btn" onClick={() => void teach(0)}>
            {t.start}
          </button>
        )}
        {rec && target && phase !== "ready" && state !== "speaking" && !tryingIt && (
          <button className="btn cls-tryit" lang={l.lang} onClick={() => void tryIt(target)}>
            {mine?.t === target ? t.sayAgainBtn : t.sayIt(target)}
          </button>
        )}
        {phase !== "ready" && phase !== "asking" && phase !== "answered" && phase !== "questions" && (
          <button className="btn cls-hand" onClick={raise}>
            {t.hand}
          </button>
        )}
      </div>
      <div className="cls-controls secondary">
        {phase === "teaching" && (
          <button className="btn ghost" onClick={pause}>
            {t.pause}
          </button>
        )}
        {(phase === "paused" || (phase === "answered" && !explained.current)) && (
          <button className="btn ghost" onClick={() => void teach(b)}>
            {phase === "answered" ? t.back : t.resume}
          </button>
        )}
        {(phase === "teaching" || phase === "paused" || (phase === "answered" && !explained.current)) && (
          <button className="btn ghost" onClick={() => void teach(b)}>
            {t.again}
          </button>
        )}
        {(phase === "teaching" || phase === "paused") &&
          (b < l.beats.length - 1 ? (
            <button className="btn ghost" onClick={() => void teach(b + 1)}>
              {t.next}
            </button>
          ) : (
            <button className="btn ghost" onClick={() => toQuestions()}>
              {t.next}
            </button>
          ))}
        <button
          className="btn ghost"
          onClick={() => {
            // three speeds: slower, normal, a little quicker
            const r = rate === 0.9 ? 1 : rate === 1 ? 0.8 : 0.9;
            setRate(r);
            rateRef.current = r;
          }}
        >
          {t.speed(rate)}
        </button>
        <button className="btn ghost" aria-pressed={stepByStep} onClick={() => setStepByStep((v) => ((stepRef.current = !v), !v))}>
          {t.stepMode}
        </button>
        <button className="btn ghost" aria-pressed={hideTr} onClick={() => setHideTr((v) => !v)}>
          {hideTr ? t.showTr : t.noTr}
        </button>
      </div>

      {phase === "speak" && (() => {
        const ln = lines[si]!;
        const heardIt = said[si];
        const hits = heardIt ? modelHits(ln.t, heardIt) : null;
        const last = si === lines.length - 1;
        return (
          <section className="cls-checks cls-say card" aria-live="polite">
            <h3>
              🎤 {t.sayH} <small className="note">{t.sayOf(si + 1, lines.length)}</small>
            </h3>
            <p className="note">{rec ? t.sayIntro : t.noRecSay}</p>
            {ln.id.startsWith("x") && <span className="dg-chip">✨ {t.newEx}</span>}
            <p className="cls-say-line" lang={l.lang}>
              {sayBusy && sayLive
                ? modelHits(ln.t, sayLive).map((w, j) => (
                    <span key={j} className={w.hit ? "hit" : ""}>
                      {w.word}{" "}
                    </span>
                  ))
                : hits
                  ? hits.map((w, j) => (
                      <span key={j} className={w.hit ? "hit" : "miss"}>
                        {w.word}{" "}
                      </span>
                    ))
                  : ln.t}
            </p>
            {!hideTr && <p className="cls-say-tr" lang={ui}>{ln.tr}</p>}
            {sayBusy && <MicBars label={sayLive ? `${t.sayHeard} «${sayLive}»` : t.sayNow} />}
            {hits && !sayBusy && (
              <p className={`cls-verdict ${hits.every((w) => w.hit) ? "ok" : "no"}`}>
                <b>{!hits.some((w) => w.hit) ? t.sayNone : hits.every((w) => w.hit) ? t.sayGood : t.saySome}</b> <small className="note">{t.sayNote}</small>
              </p>
            )}
            {heardIt === "" && !sayBusy && <p className="note">{t.sayNone}</p>}
            {err && <p className="note">{err}</p>}
            <div className="row">
              <button className="btn ghost" onClick={() => void hearLine(ln.t)}>
                {t.sayHear}
              </button>
              <button className="btn ghost" onClick={() => void hearLine(ln.t, true)}>
                {t.saySlow}
              </button>
              {rec && (
                <button className="btn" disabled={sayBusy} onClick={() => void sayLine(si)}>
                  {heardIt !== undefined ? t.sayAgainBtn : t.sayGo}
                </button>
              )}
              <button className="btn ghost" onClick={() => (last ? toChecks() : toSpeak(si + 1))}>
                {last ? t.toCheck : t.sayNextL}
              </button>
            </div>
            <p className="note">{t.sayDone(clearLines, lines.length)}</p>
          </section>
        );
      })()}

      {phase === "checks" && (() => {
        const c = checks[cur]!;
        const got = ans[cur];
        const last = cur === checks.length - 1;
        return (
          <section className="cls-checks card" aria-live="polite">
            <h3>
              ✅ {t.checks} <small className="note">{t.qOf(cur + 1, checks.length)}</small>
            </h3>
            <div className="pod-check">
              {cur >= l.checks.length && <p className="note">{t.whichSide}</p>}
              <p lang={l.lang}>
                <b>{c.q.replace(/[«»]/g, "")}</b>
              </p>
              <div className="civ-opts">
                {c.o.map((o, j) => (
                  <button key={j} lang={l.lang} className={`civ-opt ${got !== undefined && j === c.a ? "good" : ""} ${got === j && j !== c.a ? "bad" : ""}`} disabled={got !== undefined} onClick={() => pick(cur, j)}>
                    {o}
                  </button>
                ))}
              </div>
              {got !== undefined && (
                <p className={`pod-proof cls-verdict ${got === c.a ? "ok" : "no"}`}>
                  <b>{got === c.a ? t.rightV : t.wrongV}</b> {got === c.a ? c.why.replace(/[«»]/g, "") : whyNot(c.o[got]!, ui, `«${c.o[c.a]}». ${c.why}`).replace(/[«»]/g, "")}
                </p>
              )}
            </div>
            {got !== undefined && (
              <div className="row">
                <button className="btn" onClick={() => (last ? toRecap() : (setCur(cur + 1), setHl([]), fresh()))}>
                  {last ? t.seeHow : t.nextQ}
                </button>
              </div>
            )}
          </section>
        );
      })()}

      {phase === "recap" && (
        <section className="cls-checks cls-recap card">
          <h3>🌟 {t.recapH}</h3>
          <p className="cls-score">{t.score(right, checks.length)}</p>
          {Object.keys(said).length > 0 && <p className="note">{t.spoken(clearLines, lines.length)}</p>}
          <ul className="cls-recap-cols" lang={l.lang}>
            {l.board.map((col) => {
              const [head, ...rest] = col.label.split(":");
              return (
                <li key={col.label}>
                  <b>{head!.trim()}</b>
                  {rest.length > 0 && <span lang={ui}> {rest.join(":").trim()}</span>}
                  <button className="dg-chip" onClick={() => hearRow(col.rows[0]!.t)}>
                    🔊 {col.rows[0]!.t}
                  </button>
                </li>
              );
            })}
          </ul>
          {right < checks.length && (
            <div className="cls-missed">
              <small className="note">{t.missed}</small>
              {checks.map((c, n) =>
                ans[n] !== c.a ? (
                  <p key={n} className="pod-proof">
                    <b lang={l.lang}>{c.o[c.a]}</b> {c.why.replace(/[«»]/g, "")} {ans[n] !== undefined && <span className="muted">({whyNot(c.o[ans[n]!]!, ui).replace(/[«»]/g, "")})</span>}
                  </p>
                ) : null,
              )}
            </div>
          )}
          <SayYourOwn lessonId={l.id} course={l.lang} copies={[...l.board.flatMap((c) => c.rows.map((r) => r.t)), ...(l.extra ?? []).map((x) => x.t)]} />
          <div className="row">
            {story && (
              <a className="btn" href={`/chapters/${story.id}`}>
                {t.story(story.title)}
              </a>
            )}
            {nextL && nextL.id !== l.id && (
              <a className="btn" href={`/classroom/${nextL.id}`}>
                {t.nextLesson(nextL.title)}
              </a>
            )}
            <button className="btn ghost" onClick={() => toChecks()}>
              {t.retry}
            </button>
            <button className="btn ghost" onClick={restart}>
              {t.restart}
            </button>
          </div>
        </section>
      )}
      {doneAt && phase === "ready" && <p className="pod-badges"><span className="dg-chip">{t.done}</span></p>}
      <p className="note">{t.honest}</p>
    </div>
  );
}
