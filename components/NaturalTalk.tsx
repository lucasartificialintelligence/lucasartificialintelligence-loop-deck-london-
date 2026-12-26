"use client";
import "@/styles/feat-ear.css";
/**
 * Natural conversations (26 Dec, #22). Pick a talk; the other person speaks at natural speed and now and then goes
 * off-script. Answer in your own words, by voice or typing; then see (and hear) one natural way to say it.
 * Only words are compared; nothing is kept.
 */
import { useEffect, useRef, useState } from "react";
import { talksFor, type NatTalk } from "@/content/natural";
import { speak, chime } from "@/lib/audio";
import { MIC_NOTE, hearFree, micOk, ownLine } from "@/lib/say-check";
import { primeMic, releaseMic, micReason } from "@/lib/listen";
import { markLab } from "@/lib/lab-progress";

const T = {
  en: { title: "Natural conversations", lead: "Longer, faster, less predictable. Someone talks to you at natural speed, sometimes goes off-script, and you answer in your own words. B1 and up.", start: "Start", again: "🔊 Again", slower: "🐢 Slower", natural: "🗣️ Natural speed", show: "Show the words", hide: "Hide the words", say: "🎙️ Answer", listening: "Listening…", type: "Or type your answer", send: "Send", good: "✓ That answers it.", short: "Try a fuller answer: a few more words.", other: "Here's one natural way to say it:", next: "Next", done: "🌟 You held the whole conversation. Try it again: they won't say quite the same things.", back: "← All conversations", curve: "Off-script!", turn: (n: number, of: number) => `${n} of ${of}` },
  es: { title: "Conversaciones naturales", lead: "Más largas, más rápidas, menos previsibles. Alguien te habla a velocidad natural, a veces se sale del guion, y tú contestas con tus palabras. Nivel B1 en adelante.", start: "Empezar", again: "🔊 Otra vez", slower: "🐢 Más despacio", natural: "🗣️ Velocidad natural", show: "Ver el texto", hide: "Ocultar el texto", say: "🎙️ Contesta", listening: "Te escucho…", type: "O escribe tu respuesta", send: "Enviar", good: "✓ Eso responde bien.", short: "Prueba con una respuesta más completa: unas palabras más.", other: "Una forma natural de decirlo:", next: "Siguiente", done: "🌟 Has aguantado toda la conversación. Repítela: no te dirán exactamente lo mismo.", back: "← Todas las conversaciones", curve: "¡Fuera de guion!", turn: (n: number, of: number) => `${n} de ${of}` },
};

function Talk({ c, course, onBack }: { c: NatTalk; course: "en" | "es"; onBack: () => void }) {
  const ui = course === "es" ? "en" : "es";
  const t = T[ui];
  const [i, setI] = useState(0);
  const [curved, setCurved] = useState<boolean[]>(() => c.turns.map((x) => !!x.curve && Math.random() < 0.4));
  const [rate, setRate] = useState(1.05);
  const [showText, setShowText] = useState(false);
  const [said, setSaid] = useState("");
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const ctl = useRef<AbortController | null>(null);
  const turn = c.turns[i];
  const line = turn ? (curved[i] && turn.curve ? turn.curve : turn) : null;
  const flavour = course === "es" ? "spain" : "neutral";
  const play = (text: string, r = rate) => {
    ctl.current?.abort();
    const a = new AbortController();
    ctl.current = a;
    void speak(text, { lang: course, voice: "a", sex: c.sex, flavour, rate: r, signal: a.signal }).catch(() => {});
  };
  useEffect(() => {
    if (line) play(line.say);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);
  useEffect(() => () => (ctl.current?.abort(), releaseMic()), []);
  useEffect(() => {
    if (i >= c.turns.length) markLab();
  }, [i, c.turns.length]);
  // A chime once per answer that does the job.
  useEffect(() => {
    const tu = c.turns[i];
    if (!said || busy || !tu) return;
    const k = ownLine(said, tu.keys);
    if (k.words >= 4 && (k.used || k.words >= 7)) chime();
  }, [said, busy, i, c.turns]);
  const answer = async () => {
    setBusy(true);
    setErr("");
    try {
      await primeMic();
      ctl.current?.abort();
      const a = new AbortController();
      ctl.current = a;
      const h = await hearFree(course, { signal: a.signal, ms: 12000, onWords: setSaid });
      setSaid(h);
    } catch (e) {
      setErr(micReason(String((e as Error)?.message ?? e), ui));
    } finally {
      setBusy(false);
      releaseMic();
    }
  };
  if (!turn || !line)
    return (
      <div className="rvq-card">
        <p className="own-ok">{t.done}</p>
        <p className="rvq-actions">
          <button type="button" className="btn" onClick={() => (setI(0), setSaid(""), setCurved(c.turns.map((x) => !!x.curve && Math.random() < 0.4)))}>
            ↺ {t.start}
          </button>
          <button type="button" className="btn ghost" onClick={onBack}>
            {t.back}
          </button>
        </p>
      </div>
    );
  const check = said ? ownLine(said, turn.keys) : null;
  const ok = !!check && check.words >= 4 && (check.used || check.words >= 7);
  const model = curved[i] && turn.curve ? turn.curve.model : turn.model;
  return (
    <div className="rvq-card nat-talk">
      <p className="plc-progress">
        <span className="cmap-bar">
          <span style={{ width: `${(i / c.turns.length) * 100}%` }} />
        </span>
        {t.turn(i + 1, c.turns.length)}
      </p>
      <p className="nat-who">
        <span className="nat-face" aria-hidden>
          {c.sex === "f" ? "👩" : "👨"}
        </span>
        <b>{c.who}</b> {curved[i] && <span className="ear-pill">{t.curve}</span>}
      </p>
      <p className="rvq-actions">
        <button type="button" className="btn ghost small" onClick={() => play(line.say)}>
          {t.again}
        </button>
        <button type="button" className="btn ghost small" onClick={() => (setRate(rate > 1 ? 0.85 : 1.05), play(line.say, rate > 1 ? 0.85 : 1.05))}>
          {rate > 1 ? t.slower : t.natural}
        </button>
        <button type="button" className="linkish small" onClick={() => setShowText(!showText)}>
          {showText ? t.hide : t.show}
        </button>
      </p>
      {showText && (
        <p className="nat-line">
          <b lang={course}>{line.say}</b>
          <span className="muted">{line.tr}</span>
        </p>
      )}
      {!said || busy ? (
        <p className="rvq-actions">
          {micOk() && (
            <button type="button" className="btn" disabled={busy} onClick={answer}>
              {busy ? t.listening : t.say}
            </button>
          )}
          <input className="wk-type" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={t.type} aria-label={t.type} lang={course} onKeyDown={(e) => e.key === "Enter" && typed.trim() && setSaid(typed)} />
          <button type="button" className="btn ghost" disabled={!typed.trim()} onClick={() => setSaid(typed)}>
            {t.send}
          </button>
        </p>
      ) : null}
      {busy && said && <p className="muted">{said}</p>}
      {err && <p className="muted">{err}</p>}
      {said && !busy && (
        <>
          <p className="own-said" lang={course}>
            “{said}”
          </p>
          <p className={ok ? "own-ok" : "muted"}>{ok ? t.good : t.short}</p>
          <p className="nat-model">
            <small>{t.other}</small>{" "}
            <button type="button" className="linkish" onClick={() => play(model, 0.95)} lang={course}>
              🔊 {model}
            </button>
          </p>
          <p className="rvq-actions">
            <button type="button" className="btn" onClick={() => (setSaid(""), setTyped(""), setShowText(false), setI(i + 1))}>
              {t.next} →
            </button>
          </p>
        </>
      )}
    </div>
  );
}

export default function NaturalTalk({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const t = T[ui];
  const talks = talksFor(course);
  const [pick, setPick] = useState<NatTalk | null>(null);
  return (
    <section className="nat">
      <h1>💬 {t.title}</h1>
      <p>{t.lead}</p>
      {pick ? (
        <>
          <h2>{pick.title}</h2>
          <p className="muted">{pick.intro}</p>
          <Talk key={pick.id} c={pick} course={course} onBack={() => setPick(null)} />
        </>
      ) : (
        <div className="nat-grid">
          {talks.map((c) => (
            <button key={c.id} type="button" className="nat-card" onClick={() => setPick(c)}>
              <span className="cmap-cefr">{c.level}</span>
              <b>{c.title}</b>
              <small>{c.intro}</small>
              <span className="muted small">
                {c.sex === "f" ? "👩" : "👨"} {c.who} · {c.turns.length} {ui === "en" ? "turns" : "turnos"}
              </span>
            </button>
          ))}
        </div>
      )}
      <p className="muted small">{MIC_NOTE[ui]}</p>
    </section>
  );
}
