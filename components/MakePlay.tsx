"use client";
/**
 * Cut and make, on screen (28 Dec, Gemini: "turn the printables into digital companions"). The same pieces, played on a
 * phone or the whiteboard: the voice says it, you say it or answer it out loud. Scores are estimates; the
 * lessons do the scoring. Also the two print buttons (the pieces, or the teacher's key).
 */
import { useEffect, useRef, useState } from "react";
import { speak } from "@/lib/audio";
import type { Printable } from "@/content/printables";
import { canRecognise, listen } from "@/lib/listen";
import { recLang } from "@/lib/say-check";
import { gradeEs, normEs, whyNotYet } from "@/lib/spanish";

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
    return { score: r.score, tip: whyNotYet(r) };
  }
  const want = normEn(target).split(" ").filter(Boolean);
  let best = { score: 0, missing: want };
  for (const h of readings) {
    const got = new Set(normEn(h).split(" "));
    const missing = want.filter((w) => !got.has(w));
    const score = Math.round(((want.length - missing.length) / want.length) * 100);
    if (score > best.score) best = { score, missing };
  }
  return { score: best.score, tip: best.score >= 85 ? "" : best.missing.length ? `No se oyó: ${best.missing.slice(0, 3).join(", ")}.` : "Casi. Otra vez, a tu ritmo." };
}

/**
 * Say it, get the phone's estimate, say it again (28 Dec: "attempt → feedback → better attempt"). Listens only when you
 * tap; Loop Deck keeps no recordings of your voice. Shows your first try against your latest.
 */
function SayCheck({ target, lang, ui }: { target: string; lang: "en" | "es"; ui: Ui }) {
  const en = ui === "en";
  const [tries, setTries] = useState<number[]>([]);
  const [tip, setTip] = useState("");
  const [busy, setBusy] = useState(false);
  const [can, setCan] = useState(false);
  useEffect(() => setCan(canRecognise()), []);
  if (!can) return null;
  const go = async () => {
    setBusy(true);
    try {
      const h = await listen({ ms: 6000, signal: new AbortController().signal, lang: recLang(lang), expect: target.split(" ").length });
      const r = checkLine(lang, target, [h.text, ...h.alts]);
      setTries((t) => [...t, r.score]);
      setTip(r.tip);
    } catch {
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
          <b>{last}%</b> <span className="muted small">{en ? "· the phone's estimate" : "· la estimación del móvil"}</span>
          {tries.length > 1 && (
            <span className="small">
              {" "}
              · {en ? "first" : "primero"} {tries[0]}% → {en ? "now" : "ahora"} {last}%
            </span>
          )}
          {tip && <span className="mk-tip">{tip}</span>}
        </p>
      )}
    </div>
  );
}

type Ui = "en" | "es";

function useVoice(lang: "en" | "es") {
  const ctl = useRef<AbortController | null>(null);
  return (text: string, rate = 0.92) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    void speak(text.replace(/___/g, "").replace(/…/g, ""), { lang, voice: "a", sex: "f", flavour: "spain", rate, signal: c.signal }).catch(() => {});
  };
}
const pick = <X,>(xs: X[], not?: X) => {
  const ys = xs.length > 1 ? xs.filter((x) => x !== not) : xs;
  return ys[Math.floor(Math.random() * ys.length)]!;
};

export function MakePrint({ ui }: { ui: Ui }) {
  const go = (key: boolean) => {
    document.body.classList.toggle("mk-print-key", key);
    window.print();
    setTimeout(() => document.body.classList.remove("mk-print-key"), 500);
  };
  return (
    <p className="rvq-actions">
      <button className="btn" onClick={() => go(false)}>
        🖨️ {ui === "en" ? "Print the pieces (or save as PDF)" : "Imprimir las piezas (o guardar en PDF)"}
      </button>
      <button className="btn ghost" onClick={() => go(true)}>
        🗝️ {ui === "en" ? "Print the teacher's key" : "Imprimir la clave del profesor"}
      </button>
    </p>
  );
}

export default function MakePlay({ p, ui, lang }: { p: Printable; ui: Ui; lang: "en" | "es" }) {
  const en = ui === "en";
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

  return (
    <section className="card mk-play no-print">
      <h2>📱 {en ? "No printer? Play it on screen" : "¿Sin impresora? Juega en pantalla"}</h2>
      <p className="muted small">{en ? "On a phone or the class whiteboard. The voice says it; you say it out loud. The 🎙️ button listens only when you tap it, and Loop Deck keeps no recordings of your voice." : "En el móvil o en la pizarra digital. La voz lo dice y tú lo dices en voz alta. El botón 🎙️ solo escucha cuando lo pulsas, y Loop Deck no guarda grabaciones de tu voz."}</p>
      {body}
    </section>
  );
}
