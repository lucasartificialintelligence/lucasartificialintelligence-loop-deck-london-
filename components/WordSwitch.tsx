"use client";
import { recLang } from "@/lib/say-check";
import "@/styles/feat-ws.css";
/**
 * Word switch (19 Dec): the three ending switches, then twelve quick words (two of them traps). See the word in your
 * language, say it in the one you're learning; the phone checks what it heard. Nothing recorded; best score on this
 * device only.
 */
import { useEffect, useRef, useState } from "react";
import { chime, ding, speak } from "@/lib/audio";
import { canRecognise, listen, releaseMic } from "@/lib/listen";
import { SWITCH, accentSlip, round, saidIt, soundsRight, spellTip, type SwitchItem } from "@/content/switch";

const N = 12;
const BEST = (c: string) => `loopdeck.switch.${c}`;
const T = {
  en: { h: "🔁 Word switch", rules: "The three switches", tap: "Tap an example to hear it.", start: "▶ Start: 12 words", say: "🎙️ Say it in Spanish", listening: "Listening…", type: "⌨️ Type it", check: "Check", show: "Show me", right: "✓ Yes!", notQuite: "Not quite. It's:", heard: "Heard:", next: "Next →", done: (r: number, n: number) => `${r} of ${n}.`, best: (b: number) => `Your best: ${b} of ${N}.`, again: "↺ Another 12", hint: "Switch:", noRec: "This browser can't hear you: type it instead.", honest: "Loop Deck keeps no recordings of your voice. What it heard is the phone's estimate.", spell: "Right sound. Spelling:", accent: "Right. Remember the accent:", inUse: "In a sentence:", slow: "🐢 Slower", switchIs: "Switch", showRules: "The three switches" },
  es: { h: "🔁 Cambia la palabra", rules: "Los tres cambios", tap: "Toca un ejemplo para oírlo.", start: "▶ Empezar: 12 palabras", say: "🎙️ Dilo en inglés", listening: "Te escucho…", type: "⌨️ Escribirlo", check: "Comprobar", show: "Enséñamelo", right: "✓ ¡Eso es!", notQuite: "Casi. Es:", heard: "Oí:", next: "Siguiente →", done: (r: number, n: number) => `${r} de ${n}.`, best: (b: number) => `Tu mejor marca: ${b} de ${N}.`, again: "↺ Otras 12", hint: "Cambio:", noRec: "Este navegador no puede oírte: escríbelo.", honest: "Loop Deck no guarda grabaciones de tu voz. Lo que oyó es una estimación del teléfono.", spell: "Suena bien. Ortografía:", accent: "Bien. Ojo con la tilde:", inUse: "En una frase:", slow: "🐢 Más despacio", switchIs: "Cambio", showRules: "Los tres cambios" },
};

export default function WordSwitch({ c }: { c: "es" | "en" }) {
  const ui = c === "es" ? "en" : "es";
  const t = T[ui];
  const set = SWITCH[c];
  const lang = recLang(c);
  const flavour = c === "es" ? "spain" : "neutral";
  const [items, setItems] = useState<SwitchItem[]>([]);
  const [k, setK] = useState(-1);
  const [res, setRes] = useState<null | { ok: boolean; heard: string; spell?: string; accent?: boolean }>(null);
  const [playing, setPlaying] = useState("");
  const [score, setScore] = useState(0);
  const [state, setState] = useState<"" | "listening">("");
  const [typing, setTyping] = useState(false);
  const [typed, setTyped] = useState("");
  const [best, setBest] = useState<number | null>(null);
  const [rec, setRec] = useState(true);
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => {
    setRec(canRecognise());
    try {
      const b = Number(localStorage.getItem(BEST(c)));
      if (b) setBest(b);
    } catch {
      /* private mode */
    }
    return () => ctl.current?.abort();
  }, [c]);

  const hear = (text: string, rate = 0.9) => {
    ctl.current?.abort();
    const ac = new AbortController();
    ctl.current = ac;
    setPlaying(text);
    void speak(text, { lang: c, voice: "a", flavour, rate, signal: ac.signal })
      .catch(() => {})
      .finally(() => setPlaying((p) => (p === text ? "" : p)));
  };
  const begin = () => {
    setItems(round(set, N, Date.now()));
    setK(0);
    setScore(0);
    setRes(null);
    setTyping(false);
    setTyped("");
  };
  const it = items[k];
  const judge = (heard: string[], typedIt = false) => {
    if (!it) return;
    const exact = saidIt(heard, it.say, it.alt);
    // Same sound, English spelling (possibilidad, mysterioso): right, with a tip about exactly what's spelt differently.
    const sameSound = !exact && !it.trap && soundsRight(heard, it.say, it.alt);
    const ok = exact || sameSound;
    // Typed without its accent (informacion): still right, with a reminder; spoken answers can't show accents.
    const accent = ok && typedIt && accentSlip(heard[0] ?? "", it.say, it.alt);
    const spell = sameSound ? spellTip(heard[0] ?? "", it.say, ui) : undefined;
    if (ok) {
      ding();
      setScore((s) => s + 1);
    }
    setRes({ ok, heard: heard[0] ?? "", spell, accent });
    hear(it.say);
  };
  const sayIt = async () => {
    ctl.current?.abort();
    const ac = new AbortController();
    ctl.current = ac;
    setState("listening");
    try {
      const h = await listen({ ms: 6000, signal: ac.signal, lang, expect: it!.say.split(" ").length });
      if (ac.signal.aborted) return;
      const heard = [h.text, ...(h.alts ?? [])].filter(Boolean);
      if (heard.length) judge(heard);
    } finally {
      setState("");
      releaseMic();
    }
  };
  const next = () => {
    if (k + 1 >= items.length) {
      chime();
      const final = score;
      try {
        if (!best || final > best) {
          localStorage.setItem(BEST(c), String(final));
          setBest(final);
        }
      } catch {
        /* private mode */
      }
      setK(items.length);
      return;
    }
    setK(k + 1);
    setRes(null);
    setTyping(false);
    setTyped("");
  };

  return (
    <section className="wswitch" lang={ui}>
      <h1>{t.h}</h1>
      <p className="note">{set.intro}</p>
      <details className="ws-rules-box" open={k < 0}>
        <summary>{t.showRules}</summary>
      <div className="ws-rules">
        {set.rules.map((r, i) => (
          <div key={i} className="ws-rule card">
            <p className="ws-from" lang={c === "es" ? "en" : "es"}>
              <b>{r.from}</b> → <b lang={c}>{r.to}</b>
            </p>
            <p className="ws-eg">
              {r.eg.map(([a, b]) => (
                <button key={a} className={`ws-chip ${playing === b ? "playing" : ""}`} onClick={() => hear(b)} aria-pressed={playing === b}>
                  {a} → <b lang={c}>{b}</b> {playing === b ? "🔉" : "🔊"}
                </button>
              ))}
            </p>
            {r.note && <p className="note">{r.note}</p>}
          </div>
        ))}
      </div>
      </details>
      <p className="note">
        {t.tap} {set.trapNote}
      </p>

      {k < 0 && (
        <button className="btn wide" onClick={begin}>
          {t.start}
        </button>
      )}

      {it && (
        <div className="ws-card card" aria-live="polite">
          <p className="ws-count">
            {k + 1} / {items.length} · ✓ {score}
          </p>
          {!it.trap && (
            <p className="ws-pill">
              {t.switchIs}: <b>{set.rules[it.rule]!.from}</b> → <b lang={c}>{set.rules[it.rule]!.to}</b>
            </p>
          )}
          <p className="ws-cue" lang={c === "es" ? "en" : "es"}>
            {it.cue}
          </p>
          {!res && (
            <>
              <div className="row">
                {rec && (
                  <button className="btn" onClick={() => void sayIt()} disabled={state === "listening"}>
                    {state === "listening" ? t.listening : t.say}
                  </button>
                )}
                <button className="btn ghost" onClick={() => setTyping(true)}>
                  {t.type}
                </button>
                <button className="btn ghost" onClick={() => judge([""])}>
                  {t.show}
                </button>
              </div>
              {!rec && <p className="note">{t.noRec}</p>}
              {typing && (
                <form
                  className="row"
                  onSubmit={(e) => {
                    e.preventDefault();
                    judge([typed], true);
                  }}
                >
                  <input autoFocus value={typed} onChange={(e) => setTyped(e.target.value)} lang={c} aria-label={t.type} />
                  <button className="btn">{t.check}</button>
                </form>
              )}
            </>
          )}
          {res && (
            <div className={`ws-res ${res.ok ? "ok" : "no"}`}>
              <p>
                <b>{res.ok ? t.right : t.notQuite}</b>{" "}
                <button className={`ws-chip ${playing === it.say ? "playing" : ""}`} onClick={() => hear(it.say)} lang={c}>
                  <b>{it.say}</b> {playing === it.say ? "🔉" : "🔊"}
                </button>{" "}
                {it.alt?.map((x) => (
                  <button key={x} className={`ws-chip ${playing === x ? "playing" : ""}`} onClick={() => hear(x)} lang={c}>
                    <b>{x}</b> {playing === x ? "🔉" : "🔊"}
                  </button>
                ))}{" "}
                <button className="ws-chip" onClick={() => hear(it.say, 0.7)}>
                  {t.slow}
                </button>
              </p>
              {res.accent && (
                <p className="note">
                  ✍️ {t.accent} <b lang={c}>{it.say}</b>
                </p>
              )}
              {res.heard && !res.ok && (
                <p className="note">
                  {t.heard} «{res.heard}»
                </p>
              )}
              {res.spell && (
                <p className="note">
                  ✍️ {t.spell} {res.spell}
                </p>
              )}
              {it.trap && <p className="ws-trap">⚠️ {it.trap}</p>}
              <p className="ws-eg-line">
                <small>{t.inUse}</small>{" "}
                <button className={`ws-chip ${playing === it.eg[0] ? "playing" : ""}`} onClick={() => hear(it.eg[0])} lang={c}>
                  {it.eg[0]} {playing === it.eg[0] ? "🔉" : "🔊"}
                </button>
                <br />
                <small>{it.eg[1]}</small>
              </p>
              <button className="btn" onClick={next}>
                {t.next}
              </button>
            </div>
          )}
        </div>
      )}

      {k >= 0 && k >= items.length && (
        <div className="ws-card card" role="status">
          <p className="ws-cue">{t.done(score, items.length)}</p>
          {best !== null && <p className="note">🏅 {t.best(best)}</p>}
          <button className="btn wide" onClick={begin}>
            {t.again}
          </button>
        </div>
      )}
      <p className="note">{t.honest}</p>
    </section>
  );
}
