"use client";
/**
 * Question or statement? (26 Dec, #16). Part one, your ear: the same words, up or down at the end; which was it?
 * Part two, your voice: say it as a question or a statement, and see which way your voice went (the phone's estimate;
 * some phones only give words, and then part two can't show the tune).
 */
import { useEffect, useRef, useState } from "react";
import { TUNE_PAIRS, asQuestion, asStatement } from "@/content/tune-pairs";
import { speak, chime, ding } from "@/lib/audio";
import { listen, primeMic, releaseMic, micReason, canRecognise } from "@/lib/listen";
import { recLang, MIC_NOTE } from "@/lib/say-check";
import { shape, tuneOf } from "@/lib/pitch";

const T = {
  en: { title: "Question or statement?", lead: "In Spanish, «¿Vienes mañana?» and «Vienes mañana.» are the same words. Only your voice shows which is a question: it goes up at the end. A statement comes down.", ear: "1 · Your ear", play: "🔊 Play one", q: "Question ↗", s: "Statement ↘", right: "✓ Yes", wrong: "Listen again: ", voice: "2 · Your voice", sayQ: "🎙️ Say it as a question", sayS: "🎙️ Say it as a statement", up: "Your voice went up ↗: that sounds like a question.", down: "Your voice came down ↘: that sounds like a statement.", flat: "Hard to tell: try making the end clearer.", noPitch: "This phone only gives the words, not the tune, so use part one, or try on a computer.", listening: "Listening…", score: (r: number, n: number) => `${r} of ${n}`, next: "Another" },
  es: { title: "¿Pregunta o afirmación?", lead: "En inglés, «You're coming tomorrow?» y «You're coming tomorrow.» son las mismas palabras. Solo la voz dice cuál es pregunta: sube al final. La afirmación baja.", ear: "1 · Tu oído", play: "🔊 Pon una", q: "Pregunta ↗", s: "Afirmación ↘", right: "✓ Sí", wrong: "Escucha otra vez: ", voice: "2 · Tu voz", sayQ: "🎙️ Dilo como pregunta", sayS: "🎙️ Dilo como afirmación", up: "Tu voz ha subido ↗: suena a pregunta.", down: "Tu voz ha bajado ↘: suena a afirmación.", flat: "No se nota mucho: marca más el final.", noPitch: "Este móvil solo da las palabras, no la melodía. Usa la primera parte, o pruébalo en un ordenador.", listening: "Te escucho…", score: (r: number, n: number) => `${r} de ${n}`, next: "Otra" },
};

export default function TuneDrill({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const t = T[ui];
  const pairs = TUNE_PAIRS[course];
  const [k, setK] = useState(0);
  const [q, setQ] = useState<{ isQ: boolean; pick?: boolean } | null>(null);
  const [score, setScore] = useState({ r: 0, n: 0 });
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState("");
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => (ctl.current?.abort(), releaseMic()), []);
  const p = pairs[k % pairs.length]!;
  const fresh = () => {
    ctl.current?.abort();
    const a = new AbortController();
    ctl.current = a;
    return a;
  };
  const say = (isQ: boolean) => void speak(isQ ? asQuestion(p.words, course) : asStatement(p.words), { lang: course, voice: "a", sex: "f", flavour: course === "es" ? "spain" : "neutral", rate: 0.9, signal: fresh().signal }).catch(() => {});
  const playOne = () => {
    const isQ = Math.random() < 0.5;
    setQ({ isQ });
    say(isQ);
  };
  const pick = (v: boolean) => {
    if (!q || q.pick !== undefined) return;
    const ok = v === q.isQ;
    (ok ? chime : ding)();
    setScore((s) => ({ r: s.r + (ok ? 1 : 0), n: s.n + 1 }));
    setQ({ ...q, pick: v });
  };
  const sayIt = async () => {
    setBusy(true);
    setRes("");
    try {
      await primeMic();
      const h = await listen({ ms: 4500, signal: fresh().signal, lang: recLang(course), expect: p.words.split(" ").length });
      const tune = h.pitch?.length ? tuneOf(shape(h.pitch)) : null;
      setRes(!h.pitch?.length ? t.noPitch : tune === "rise" || tune === "fall-rise" ? t.up : tune === "fall" ? t.down : t.flat);
    } catch (e) {
      setRes(micReason(String((e as Error)?.message ?? e), ui));
    } finally {
      setBusy(false);
      releaseMic();
    }
  };
  return (
    <section className="tune">
      <h1>❓ {t.title}</h1>
      <p>{t.lead}</p>
      <div className="rvq-card">
        <p className="tune-words" lang={course}>
          {p.words} … <span className="muted" lang={ui}>({p.tr})</span>
        </p>
        <h2>{t.ear}</h2>
        <p className="rvq-actions">
          <button type="button" className="btn" onClick={playOne}>
            {t.play}
          </button>
          {q && (
            <>
              <button type="button" className={`btn ghost ${q.pick !== undefined ? (q.isQ ? "plc-good" : q.pick ? "plc-bad" : "") : ""}`} onClick={() => pick(true)}>
                {t.q}
              </button>
              <button type="button" className={`btn ghost ${q.pick !== undefined ? (!q.isQ ? "plc-good" : !q.pick ? "plc-bad" : "") : ""}`} onClick={() => pick(false)}>
                {t.s}
              </button>
            </>
          )}
        </p>
        {q?.pick !== undefined && (
          <p>
            <b>{q.pick === q.isQ ? t.right : t.wrong}</b>{" "}
            <button type="button" className="linkish" onClick={() => say(true)} lang={course}>
              {asQuestion(p.words, course)}
            </button>{" "}
            ·{" "}
            <button type="button" className="linkish" onClick={() => say(false)} lang={course}>
              {asStatement(p.words)}
            </button>
          </p>
        )}
        <p className="muted">{t.score(score.r, score.n)}</p>
        {canRecognise() && (
          <>
            <h2>{t.voice}</h2>
            <p className="rvq-actions">
              <button type="button" className="btn" disabled={busy} onClick={sayIt}>
                {busy ? t.listening : `${t.sayQ}: ${asQuestion(p.words, course)}`}
              </button>
              <button type="button" className="btn ghost" disabled={busy} onClick={sayIt}>
                {t.sayS}: {asStatement(p.words)}
              </button>
            </p>
            {res && <p className="own-said">{res}</p>}
          </>
        )}
        <p className="rvq-actions">
          <button type="button" className="btn ghost" onClick={() => (setK(k + 1), setQ(null), setRes(""))}>
            {t.next} →
          </button>
        </p>
      </div>
      <p className="muted small">{MIC_NOTE[ui]}</p>
    </section>
  );
}
