"use client";
/**
 * Cut and make, on screen (28 Dec, Gemini: "turn the printables into digital companions"). The same pieces, played on a
 * phone or the whiteboard: the voice says it, you say it or answer it out loud. Nothing is scored here; the
 * lessons do the scoring. Also the two print buttons (the pieces, or the teacher's key).
 */
import { useRef, useState } from "react";
import { speak } from "@/lib/audio";
import type { Printable } from "@/content/printables";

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
    const list = p.kind === "cube" ? p.faces : p.items;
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
      <p className="muted small">{en ? "On a phone or the class whiteboard. The voice says it; you say it out loud. This doesn't use the microphone." : "En el móvil o en la pizarra digital. La voz lo dice y tú lo dices en voz alta. Esto no usa el micrófono."}</p>
      {body}
    </section>
  );
}
