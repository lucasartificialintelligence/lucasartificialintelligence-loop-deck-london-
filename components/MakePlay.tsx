"use client";
/**
 * Cut and make, on screen (28 Dec, Gemini: "turn the printables into digital companions"). The same pieces, played on a
 * phone or the whiteboard: the voice says it, you say it or answer it out loud. Scores are estimates; the
 * lessons do the scoring. Also the two print buttons (the pieces, or the teacher's key).
 */
import { useEffect, useRef, useState } from "react";
import { otherPlaceVoice, speak, speakOther } from "@/lib/audio";
import { phrasesOf, type Printable } from "@/content/printables";
import { canRecognise, listen } from "@/lib/listen";
import { recLang } from "@/lib/say-check";
import { gradeEs, normEs, whyNotYet } from "@/lib/spanish";
import { logCoach, logHeard, logKind, logSay } from "@/lib/practice-log";
import { slipsIn } from "@/content/ninth";
import { honestCap, verdict } from "@/lib/score";
import { retryPlan, RETRY_TIP, type Retry } from "@/lib/retry-plan";
import ReportLine from "@/components/ReportLine";

const plainWords = (t: string) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9' ]+/g, " ")
    .split(/\s+/)
    .filter(Boolean);
const normEn = (t: string) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9' ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** The phone's estimate for one fixed line, and one thing to improve. */
export function checkLine(lang: "en" | "es", target: string, readings: string[]): { score: number; tip: string } {
  if (lang === "es") {
    const r = gradeEs({ id: "make", kind: "prompt", cue: "", answers: [target] }, readings);
    return { score: honestCap(r.score, r.score >= 70), tip: whyNotYet(r) };
  }
  const want = normEn(target).split(" ").filter(Boolean);
  let best = { score: 0, missing: want };
  for (const h of readings) {
    const got = new Set(normEn(h).split(" "));
    const missing = want.filter((w) => !got.has(w));
    const score = Math.round(((want.length - missing.length) / want.length) * 100);
    if (score > best.score) best = { score, missing };
  }
  return { score: honestCap(best.score, best.score >= 70), tip: best.score >= 85 ? "" : best.missing.length ? `No se oyó: ${best.missing.slice(0, 3).join(", ")}.` : "Casi. Otra vez, a tu ritmo." };
}

/**
 * Say it, get the phone's estimate, say it again (28 Dec: "attempt → feedback → better attempt"). Listens only when you
 * tap; Loop Deck keeps no recordings of your voice. Shows your first try against your latest.
 */
export function SayCheck({ target, lang, ui, onScore, rec }: { target: string; lang: "en" | "es"; ui: Ui; onScore?: (n: number) => void; rec?: string }) {
  const en = ui === "en";
  const [tries, setTries] = useState<number[]>([]);
  const [tip, setTip] = useState("");
  const [busy, setBusy] = useState(false);
  const [can, setCan] = useState<boolean | null>(null);
  const [heard, setHeard] = useState("");
  const [conf, setConf] = useState<number | null>(null);
  const [plan, setPlan] = useState<Retry>("ok");
  const misses = useRef(0);
  const [missing, setMissing] = useState<string[]>([]);
  const [micFail, setMicFail] = useState(false);
  useEffect(() => setCan(canRecognise()), []);
  if (can === null) return null;
  // 1 Jan (review, #1): say so plainly when this phone can't score, instead of hiding the button.
  if (!can) return <p className="small muted">{en ? "Your phone can't score pronunciation here. You can still practise speaking, but scoring is off." : "Tu móvil no puede puntuar la pronunciación aquí. Puedes seguir practicando en voz alta, pero sin puntuación."}</p>;
  const go = async () => {
    setBusy(true);
    try {
      const h = await listen({ ms: 6000, signal: new AbortController().signal, lang: rec ?? recLang(lang), expect: target.split(" ").length });
      const r = checkLine(lang, target, [h.text, ...h.alts]);
      setHeard(h.text);
      setConf(typeof h.confidence === "number" && h.confidence > 0 ? h.confidence : null);
      misses.current = r.score >= 70 ? 0 : misses.current + 1;
      const want = plainWords(target);
      const got = new Set(plainWords(h.text));
      const gone = want.filter((w) => !got.has(w));
      setMissing(gone);
      const pl = retryPlan({ heard: h.text, score: r.score, missing: gone.length, words: want.length, missesInRow: misses.current });
      setPlan(pl);
      logKind(lang, target, pl);
      setTries((t) => [...t, r.score]);
      onScore?.(r.score);
      logSay(lang, target, r.score);
      logCoach(lang, slipsIn(lang, target, h.text));
      logHeard(lang, target, h.text, r.score);
      setMicFail(false);
      setTip(r.tip);
    } catch {
      setMicFail(true);
      setTip(en ? "The microphone didn't start. Check the browser lets this page use it." : "El micrófono no arrancó. Mira si el navegador deja usarlo a esta página.");
    } finally {
      setBusy(false);
    }
  };
  const last = tries[tries.length - 1];
  return (
    <div className="mk-check">
      <button className="btn small" onClick={() => void go()} disabled={busy}>
        🎙️ {busy ? (en ? "Listening…" : "Escuchando…") : tries.length ? (en ? "Say it again" : "Dilo otra vez") : en ? "Say it and get an estimate" : "Dilo y recibe una estimación"}
      </button>
      {last !== undefined && (
        <p aria-live="polite">
          <b>{last}%</b> <span className="muted small">{en ? "· pronunciation, the phone's estimate" : "· pronunciación, la estimación del móvil"}</span> · {en ? "Words" : "Palabras"}: <span className={`verdict v-${verdict(last, ui).key}`}>{verdict(last, ui).label}</span>
          {heard && (
            <span className="small muted" lang={lang}>
              {" "}
              · {en ? "It heard" : "Ha oído"}: «{heard}»
            </span>
          )}
          {/* 1 Jan (#22): how sure the phone was of the words, kept apart from the score. Not every phone says. */}
          {heard && conf !== null && (
            <span className="small muted">
              {" "}
              · {en ? "How sure the phone was of the words" : "Seguridad del móvil con las palabras"}: {conf >= 0.8 ? (en ? "high" : "alta") : conf >= 0.5 ? (en ? "medium" : "media") : en ? "low" : "baja"}
            </span>
          )}
          {plan !== "ok" && <span className="mk-tip">{RETRY_TIP[plan][en ? "en" : "es"]}</span>}
          {/* 1 Jan (review #30): the expected line and the words the phone didn't hear. */}
          {heard && missing.length > 0 && last < 70 && (
            <span className="small">
              {" "}
              · {en ? "Expected" : "Se esperaba"}: <span lang={lang}>«{target}»</span> · {en ? "Not heard" : "No se oyó"}:{" "}
              <b lang={lang}>{missing.join(", ")}</b>
            </span>
          )}
          {tries.length > 1 && (
            <span className="small">
              {" "}
              · {en ? "first" : "primero"} {tries[0]}% → {en ? "now" : "ahora"} {last}%
            </span>
          )}
          {tip && <span className="mk-tip">{tip}</span>}
        </p>
      )}
      {micFail && <p className="small"><span className="verdict v-off">{en ? "Mic failed" : "Falló el micrófono"}</span></p>}
      {last !== undefined && last < 60 && backChain(target).length > 1 && <FixUp target={target} lang={lang} en={en} />}
      {last !== undefined && <ReportLine line={target} en={en} />}
    </div>
  );
}

/**
 * The instant fix-up (31 Dec, #1): a missed line is rebuilt from its end ("back-chaining"), so the hardest part, the
 * end of a long line, is said most. Three steps: the last words, the second half, the whole line. Then try again.
 */
export function backChain(target: string): string[] {
  const w = target.trim().split(/\s+/);
  if (w.length < 3) return [target];
  const tail = w.slice(-2).join(" ");
  const half = w.slice(-Math.ceil(w.length / 2)).join(" ");
  return [...new Set([tail, half, target])];
}
function FixUp({ target, lang, en }: { target: string; lang: "en" | "es"; en: boolean }) {
  const steps = backChain(target);
  const play = (t: string) => void speak(t, { lang, voice: "a", sex: "f", flavour: "spain", rate: 0.8, signal: new AbortController().signal }).catch(() => {});
  return (
    <div className="fixup">
      <p className="small">
        <b>🔧 {en ? "Quick fix-up: build it from the end" : "Arreglo rápido: constrúyela desde el final"}</b>
      </p>
      <ol>
        {steps.map((s) => (
          <li key={s} lang={lang}>
            <button className="linklike" onClick={() => play(s)} aria-label={en ? `Hear: ${s}` : `Oír: ${s}`}>
              🔊
            </button>{" "}
            {s}
          </li>
        ))}
      </ol>
      <p className="small muted">{en ? "Hear each part, say it out loud, then tap «Say it again»." : "Oye cada parte, dila en voz alta y luego pulsa «Dilo otra vez»."}</p>
    </div>
  );
}

type Ui = "en" | "es";

/** The voice, with the page's two switches (28 Dec): natural speed (#46) and a voice from the other side of the Atlantic (#47). */
const voiceOpts = { fast: false, other: false };
function useVoice(lang: "en" | "es") {
  const ctl = useRef<AbortController | null>(null);
  return (text: string, rate = 0.92) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    const t = text.replace(/___/g, "").replace(/…/g, "");
    const r = voiceOpts.fast && rate >= 0.9 ? 1.08 : rate;
    if (voiceOpts.other) void speakOther(t, lang, r, c.signal).catch(() => {});
    else void speak(t, { lang, voice: "a", sex: "f", flavour: "spain", rate: r, signal: c.signal }).catch(() => {});
  };
}
const pick = <X,>(xs: X[], not?: X) => {
  const ys = xs.length > 1 ? xs.filter((x) => x !== not) : xs;
  return ys[Math.floor(Math.random() * ys.length)]!;
};

/** Print buttons and options (28 Dec): colour or black and white, A4 or US Letter, easy-read; remembered on this device. */
export function MakePrint({ ui }: { ui: Ui }) {
  const en = ui === "en";
  const [o, setO] = useState({ colour: false, letter: false, easy: false });
  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem("loopdeck.make.print") || "{}") as Partial<typeof o>;
      setO((x) => ({ ...x, ...v }));
    } catch {
      /* private mode */
    }
  }, []);
  useEffect(() => {
    document.body.classList.toggle("mk-colour", o.colour);
    document.body.classList.toggle("mk-letter", o.letter);
    document.body.classList.toggle("mk-easy", o.easy);
    try {
      localStorage.setItem("loopdeck.make.print", JSON.stringify(o));
    } catch {
      /* private mode */
    }
  }, [o]);
  const go = (key: boolean) => {
    document.body.classList.toggle("mk-print-key", key);
    window.print();
    setTimeout(() => document.body.classList.remove("mk-print-key"), 500);
  };
  const opt = (k: keyof typeof o, on: string) => (
    <button role="switch" aria-checked={o[k]} className={`rp-chip small ${o[k] ? "on" : ""}`} onClick={() => setO((x) => ({ ...x, [k]: !x[k] }))}>
      {on}
    </button>
  );
  return (
    <>
      <p className="row mk-opts" aria-label={en ? "Print options" : "Opciones de impresión"}>
        {opt("colour", en ? "🎨 Colour" : "🎨 En color")}
        {opt("letter", en ? "📄 US Letter (94%)" : "📄 Carta EE. UU. (94 %)")}
        {opt("easy", en ? "🔤 Easy-read and dyslexia-friendly (clearer font, more spacing, cream paper)" : "🔤 Lectura fácil y apta para dislexia (letra más clara, más espacio, papel crema)")}
      </p>
      <p className="rvq-actions">
        <button className="btn" onClick={() => go(false)}>
          🖨️ {en ? "Print the pieces (or save as PDF)" : "Imprimir las piezas (o guardar en PDF)"}
        </button>
        <button className="btn ghost" onClick={() => go(true)}>
          🗝️ {en ? "Print the cover pack: lesson plan and key" : "Imprimir el pack para sustitutos: plan y clave"}
        </button>
      </p>
    </>
  );
}

export default function MakePlay({ p, ui, lang }: { p: Printable; ui: Ui; lang: "en" | "es" }) {
  const en = ui === "en";
  const [mode, setMode] = useState<"play" | "point" | "challenge" | "teams">("play");
  const say = useVoice(lang);
  const [shown, setShown] = useState<string | null>(null);
  const [reveal, setReveal] = useState<string | null>(null);
  const [sortAt, setSortAt] = useState(0);
  const [sortMsg, setSortMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const yourTurn = en ? "Your turn: say it out loud." : "Tu turno: dilo en voz alta.";
  const answerIt = en ? "Your turn: answer out loud." : "Tu turno: contesta en voz alta.";

  let body: React.ReactNode = null;
  if (p.kind === "cube" || p.kind === "spinner" || p.kind === "slider") {
    const list = p.kind === "cube" ? p.faces.map((f) => f[0]) : p.items;
    const full = (x: string) => (p.kind === "cube" ? x : p.kind === "spinner" ? p.frame.replace("___", x) : `${p.before} ${x}${p.after}`);
    const btn = p.kind === "cube" ? (en ? "🎲 Roll" : "🎲 Lanzar") : p.kind === "spinner" ? (en ? "🌀 Spin" : "🌀 Girar") : en ? "↕️ Pull" : "↕️ Tirar";
    body = (
      <>
        <button
          className="btn"
          onClick={() => {
            const x = pick(list, shown ?? undefined);
            setShown(x);
            say(full(x));
          }}
        >
          {btn}
        </button>
        {shown && (
          <div className="mk-show" aria-live="polite">
            <p className="mk-big" lang={lang}>
              {full(shown)}
            </p>
            <p className="muted">{p.kind === "cube" ? answerIt : yourTurn}</p>
            {p.kind === "cube" && (
              <p className="small" lang={lang}>
                {en ? "Then the follow-up: " : "Luego la siguiente: "}
                <b>{p.faces.find((f) => f[0] === shown)?.[1]}</b> {en ? "· and ask it back." : "· y pregúntala tú también."}
              </p>
            )}
            {p.kind !== "cube" && <SayCheck key={shown} target={full(shown)} lang={lang} ui={ui} />}
            <button className="btn ghost small" onClick={() => say(full(shown), 0.7)}>
              🐢 {en ? "Again, slowly" : "Otra vez, despacio"}
            </button>
          </div>
        )}
      </>
    );
  } else if (p.kind === "dominoes") {
    body = (
      <>
        <button
          className="btn"
          onClick={() => {
            const pair = pick(p.pairs, p.pairs.find((x) => x[0] === shown));
            setShown(pair[0]);
            setReveal(null);
            say(pair[0]);
          }}
        >
          🔊 {en ? "Ask me a question" : "Hazme una pregunta"}
        </button>
        {shown && (
          <div className="mk-show" aria-live="polite">
            <p className="mk-big" lang={lang}>
              {shown}
            </p>
            <p className="muted">{answerIt}</p>
            <SayCheck key={shown} target={p.pairs.find((x) => x[0] === shown)![1]} lang={lang} ui={ui} />
            {reveal ? (
              <p lang={lang}>
                ✔ <b>{reveal}</b>
              </p>
            ) : (
              <button
                className="btn ghost small"
                onClick={() => {
                  const a = p.pairs.find((x) => x[0] === shown)![1];
                  setReveal(a);
                  say(a);
                }}
              >
                {en ? "Hear the answer on the card" : "Escucha la respuesta de la tarjeta"}
              </button>
            )}
          </div>
        )}
      </>
    );
  } else if (p.kind === "tents") {
    body = (
      <div className="mk-roles">
        {p.cards.map((c) => (
          <div key={c.role} className="card">
            <b lang={lang}>{c.role}</b> <span className="muted small">· {c.situation}</span>
            <ul>
              {c.lines.map((l) => (
                <li key={l}>
                  <button className="linklike" onClick={() => say(l)} lang={lang}>
                    🔊 {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="note">
          {en ? "Then act it out with a voice: " : "Luego represéntalo con una voz: "}
          <a href={lang === "es" ? "/escenas?c=es" : "/escenas"}>{en ? "the scenes →" : "las escenas →"}</a>
        </p>
      </div>
    );
  } else if (p.kind === "sort") {
    const card = p.cards[sortAt % p.cards.length]!;
    const choose = (side: 0 | 1) => {
      const ok = side === card[1];
      const sentence = `${p.frames[card[1]].replace("…", "")} ${card[0].split("/")[0]}`;
      setSortMsg({ ok, text: ok ? `✔ ${sentence} · ${card[2]}` : `✗ ${p.heads[card[1]]}: ${sentence} · ${card[2]}` });
      say(sentence);
    };
    body = (
      <>
        <p className="mk-big" lang={lang}>
          {card[0]}
        </p>
        <div className="row">
          {p.heads.map((h, k) => (
            <button key={h} className="btn" onClick={() => choose(k as 0 | 1)} disabled={!!sortMsg}>
              {h}
            </button>
          ))}
        </div>
        {sortMsg && (
          <div className="mk-show" aria-live="polite">
            <p className={`mk-why ${sortMsg.ok ? "ok" : "no"}`} lang={lang}>
              {sortMsg.text}
            </p>
            <p className="muted">{yourTurn}</p>
            <SayCheck key={sortAt} target={`${p.frames[card[1]].replace("…", "")} ${card[0].split("/")[0]}`} lang={lang} ui={ui} />
            <button
              className="btn ghost small"
              onClick={() => {
                setSortMsg(null);
                setSortAt((n) => n + 1);
              }}
            >
              {en ? "Next card →" : "Siguiente →"}
            </button>
          </div>
        )}
      </>
    );
  }

  if (!body) body = <OtherPlay p={p} ui={ui} lang={lang} say={say} />;
  const phrases = phrasesOf(p);
  return (
    <section className="card mk-play no-print" id="play">
      <h2>📱 {en ? "No printer? Play it on screen" : "¿Sin impresora? Juega en pantalla"}</h2>
      <p className="muted small">{en ? "On a phone or the class whiteboard. The voice says it; you say it out loud. The 🎙️ button listens only when you tap it, and Loop Deck keeps no recordings of your voice." : "En el móvil o en la pizarra digital. La voz lo dice y tú lo dices en voz alta. El botón 🎙️ solo escucha cuando lo pulsas, y Loop Deck no guarda grabaciones de tu voz."}</p>
      <VoiceSwitches ui={ui} lang={lang} />
      <div className="row mk-modes" role="tablist">
        {(["play", "point", "challenge", "teams"] as const)
          .filter((m) => m === "play" || phrases.length >= 4)
          .map((m) => (
            <button key={m} role="tab" aria-selected={mode === m} className={`rp-chip small ${mode === m ? "on" : ""}`} onClick={() => setMode(m)}>
              {
                {
                  play: en ? "▶ Play" : "▶ Jugar",
                  point: en ? "👂 Listen and point" : "👂 Escucha y señala",
                  challenge: en ? "⚡ Challenge: faster and faster" : "⚡ Reto: cada vez más rápido",
                  teams: en ? "🏆 Teams (whiteboard)" : "🏆 Equipos (pizarra digital)",
                }[m]
              }
            </button>
          ))}
      </div>
      {mode === "play" && body}
      {mode === "point" && <ListenPoint phrases={phrases} ui={ui} lang={lang} say={say} />}
      {mode === "challenge" && <Challenge phrases={phrases} ui={ui} lang={lang} say={say} />}
      {mode === "teams" && <Teams phrases={phrases} ui={ui} lang={lang} say={say} />}
    </section>
  );
}

type Say = (text: string, rate?: number) => void;

function VoiceSwitches({ ui, lang }: { ui: Ui; lang: "en" | "es" }) {
  const en = ui === "en";
  const [fast, setFast] = useState(false);
  const [other, setOther] = useState(false);
  const [has, setHas] = useState(false);
  useEffect(() => {
    const check = () => setHas(!!otherPlaceVoice(lang));
    check();
    if (typeof speechSynthesis !== "undefined") speechSynthesis.addEventListener?.("voiceschanged", check);
    return () => {
      if (typeof speechSynthesis !== "undefined") speechSynthesis.removeEventListener?.("voiceschanged", check);
    };
  }, [lang]);
  return (
    <p className="row mk-voice">
      <button role="switch" aria-checked={fast} className={`rp-chip small ${fast ? "on" : ""}`} onClick={() => setFast((v) => ((voiceOpts.fast = !v), !v))}>
        🐇 {en ? "Natural speed" : "Velocidad natural"}
      </button>
      {has && (
        <button role="switch" aria-checked={other} className={`rp-chip small ${other ? "on" : ""}`} onClick={() => setOther((v) => ((voiceOpts.other = !v), !v))}>
          🌍 {lang === "es" ? (en ? "A Latin American voice" : "Una voz de Latinoamérica") : en ? "An American voice" : "Una voz de EE. UU."}
        </button>
      )}
    </p>
  );
}

/** #45: the voice says one of four; tap the one you heard. */
function ListenPoint({ phrases, ui, lang, say }: { phrases: string[]; ui: Ui; lang: "en" | "es"; say: Say }) {
  const en = ui === "en";
  const [round, setRound] = useState<{ options: string[]; answer: string } | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState({ right: 0, all: 0 });
  const next = () => {
    const opts = [...phrases].sort(() => Math.random() - 0.5).slice(0, 4);
    const answer = opts[Math.floor(Math.random() * opts.length)]!;
    setRound({ options: opts, answer });
    setPicked(null);
    say(answer);
  };
  return (
    <div className="mk-show">
      <button className="btn" onClick={next}>
        🔊 {round ? (en ? "Next one" : "La siguiente") : en ? "Start: listen" : "Empieza: escucha"}
      </button>
      {round && (
        <>
          <div className="mk-point" lang={lang}>
            {round.options.map((o) => (
              <button
                key={o}
                className={`mk-opt ${picked ? (o === round.answer ? "ok" : o === picked ? "no" : "") : ""}`}
                disabled={!!picked}
                onClick={() => {
                  setPicked(o);
                  setScore((sc) => ({ right: sc.right + (o === round.answer ? 1 : 0), all: sc.all + 1 }));
                }}
              >
                {o}
              </button>
            ))}
          </div>
          <p className="row">
            <button className="btn ghost small" onClick={() => say(round.answer, 0.7)}>
              🐢 {en ? "Again, slowly" : "Otra vez, despacio"}
            </button>
            <span className="muted small">{en ? `${score.right} of ${score.all} right` : `${score.right} de ${score.all} bien`}</span>
          </p>
          {picked && <p className="muted">{en ? "Now say it out loud." : "Ahora dilo en voz alta."}</p>}
        </>
      )}
    </div>
  );
}

/** #41: say it clean (85%+) and the next one comes a little faster. */
function Challenge({ phrases, ui, lang, say }: { phrases: string[]; ui: Ui; lang: "en" | "es"; say: Say }) {
  const en = ui === "en";
  const [line, setLine] = useState<string | null>(null);
  const [rate, setRate] = useState(0.8);
  const [streak, setStreak] = useState(0);
  const go = (r = rate) => {
    const l = pick(phrases, line ?? undefined);
    setLine(l);
    say(l, r);
  };
  return (
    <div className="mk-show">
      <p className="muted small">{en ? `Speed ${Math.round(rate * 100)}% · ${streak} in a row` : `Velocidad ${Math.round(rate * 100)} % · ${streak} seguidas`}</p>
      <button className="btn" onClick={() => go()}>
        ⚡ {line ? (en ? "Next" : "Siguiente") : en ? "Start" : "Empieza"}
      </button>
      {line && (
        <>
          <p className="mk-big" lang={lang}>
            {line}
          </p>
          <SayCheck
            key={line}
            target={line}
            lang={lang}
            ui={ui}
            onScore={(n) => {
              if (n >= 85) {
                setStreak((x) => x + 1);
                setRate((r) => Math.min(1.25, +(r + 0.05).toFixed(2)));
              } else setStreak(0);
            }}
          />
          <p className="row">
            <button className="btn ghost small" onClick={() => (setStreak((x) => x + 1), setRate((r) => Math.min(1.25, +(r + 0.05).toFixed(2))))}>
              ✓ {en ? "I said it clean (no mic)" : "Lo dije bien (sin micro)"}
            </button>
          </p>
        </>
      )}
    </div>
  );
}

/** #42/#43: two teams on the whiteboard. A line each in turn; the teacher or the phone's estimate gives the point. */
export function Teams({ phrases, ui, lang, say }: { phrases: string[]; ui: Ui; lang: "en" | "es"; say: Say }) {
  const en = ui === "en";
  const [turn, setTurn] = useState<0 | 1>(0);
  const [pts, setPts] = useState<[number, number]>([0, 0]);
  const [line, setLine] = useState<string | null>(null);
  const names = en ? ["Team A", "Team B"] : ["Equipo A", "Equipo B"];
  const point = (ok: boolean) => {
    if (ok) setPts((p) => (turn === 0 ? [p[0] + 1, p[1]] : [p[0], p[1] + 1]));
    setTurn((t) => (t === 0 ? 1 : 0));
    setLine(null);
  };
  return (
    <div className="mk-teams">
      <div className="mk-score">
        {names.map((n, i) => (
          <div key={n} className={`mk-team ${turn === i ? "on" : ""}`}>
            <span>{n}</span>
            <b>{pts[i]}</b>
          </div>
        ))}
      </div>
      {!line ? (
        <button
          className="btn"
          onClick={() => {
            const l = pick(phrases);
            setLine(l);
            say(l);
          }}
        >
          🔊 {en ? `${names[turn]}: your line` : `${names[turn]}: vuestra frase`}
        </button>
      ) : (
        <>
          <p className="mk-huge" lang={lang}>
            {line}
          </p>
          <p className="muted">{en ? "Say it together, then one of you alone, without looking." : "Decidla juntos y luego uno solo, sin mirar."}</p>
          <SayCheck key={line} target={line} lang={lang} ui={ui} onScore={(n) => n >= 85 && point(true)} />
          <p className="row">
            <button className="btn small" onClick={() => point(true)}>
              ✓ {en ? "Point" : "Punto"}
            </button>
            <button className="btn ghost small" onClick={() => point(false)}>
              ✗ {en ? "No point: next team" : "Sin punto: el otro equipo"}
            </button>
          </p>
        </>
      )}
    </div>
  );
}

/** Play for the newer kinds: one simple, speaking-first round each, or every phrase to hear and say. */
function OtherPlay({ p, ui, lang, say }: { p: Printable; ui: Ui; lang: "en" | "es"; say: Say }) {
  const en = ui === "en";
  const [shown, setShown] = useState<string | null>(null);
  const [extra, setExtra] = useState<string | null>(null);
  const [called, setCalled] = useState<string[]>([]);
  const yourTurn = en ? "Your turn: say it out loud." : "Tu turno: dilo en voz alta.";
  if (p.kind === "bingo") {
    const left = p.words.filter((w) => !called.includes(w));
    return (
      <div className="mk-show">
        <button
          className="btn"
          disabled={!left.length}
          onClick={() => {
            const w = pick(left);
            setCalled((c) => [...c, w]);
            say(w);
          }}
        >
          🎱 {en ? "Call the next one" : "Canta la siguiente"}
        </button>
        {called.length > 0 && (
          <>
            <p className="mk-big" lang={lang}>
              {called[called.length - 1]}
            </p>
            <p className="muted small" lang={lang}>
              {en ? "Called: " : "Cantadas: "}
              {called.join(" · ")}
            </p>
            <button className="btn ghost small" onClick={() => setCalled([])}>
              {en ? "New game" : "Partida nueva"}
            </button>
          </>
        )}
      </div>
    );
  }
  if (p.kind === "clock" || p.kind === "wheel2" || p.kind === "fortune") {
    const items: [string, string][] =
      p.kind === "clock" ? p.times.map(([h, m, said]) => [`🕒 ${h}:${String(m).padStart(2, "0")}`, said]) : p.kind === "wheel2" ? p.examples : p.questions.map((q, i) => [`${p.colours[i % 4]} · ${i + 1}`, q]);
    return (
      <div className="mk-show">
        <button
          className="btn"
          onClick={() => {
            const it = pick(items);
            setShown(it[0]);
            setExtra(it[1]);
            if (p.kind === "fortune") say(it[1]);
          }}
        >
          {p.kind === "clock" ? (en ? "🕒 A time" : "🕒 Una hora") : p.kind === "wheel2" ? (en ? "🎡 Spin" : "🎡 Girar") : en ? "🔮 Pick a flap" : "🔮 Elige una solapa"}
        </button>
        {shown && extra && (
          <>
            <p className="mk-big" lang={lang}>
              {p.kind === "fortune" ? extra : shown}
            </p>
            <p className="muted">{p.kind === "fortune" ? (en ? "Answer out loud, then ask it back." : "Contesta en voz alta y pregúntalo tú también.") : yourTurn}</p>
            {p.kind !== "fortune" && (
              <button className="btn ghost small" onClick={() => say(extra)}>
                🔊 {en ? "Hear the answer" : "Escucha la respuesta"}
              </button>
            )}
            <SayCheck key={extra} target={extra} lang={lang} ui={ui} />
          </>
        )}
      </div>
    );
  }
  if (p.kind === "flipbook" || p.kind === "board") {
    return (
      <div className="mk-show">
        <button
          className="btn"
          onClick={() => {
            if (p.kind === "flipbook") setShown(`${pick(p.cols[0])} · ${pick(p.cols[1])} · ${pick(p.cols[2])}`);
            else setShown(`🎲 ${1 + Math.floor(Math.random() * 6)} → ${pick(p.squares)}`);
          }}
        >
          {p.kind === "flipbook" ? (en ? "📚 Flip" : "📚 Pasar") : en ? "🎲 Roll" : "🎲 Tirar"}
        </button>
        {shown && (
          <>
            <p className="mk-big" lang={p.kind === "flipbook" ? lang : ui}>
              {shown}
            </p>
            <p className="muted">{p.kind === "flipbook" ? (en ? "Say it as one sentence, with the verb changed to fit the person." : "Dilo como una frase, con el verbo cambiado para que encaje con la persona.") : yourTurn}</p>
          </>
        )}
      </div>
    );
  }
  const list = phrasesOf(p);
  if (!list.length) return <p className="muted small">{en ? "This one is for the wall: point to a line and the class says it." : "Esta es para la pared: señala una frase y la clase la dice."}</p>;
  return (
    <ul className="mk-hear" lang={lang}>
      {list.map((l) => (
        <li key={l}>
          <button className="linklike" onClick={() => say(l)}>
            🔊 {l}
          </button>
        </li>
      ))}
    </ul>
  );
}
