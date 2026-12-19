"use client";
/**
 * London Mate: a free conversation with an AI Londoner, hands-free. It speaks, a chime, you answer out loud, it replies,
 * and a one-line tip in Spanish appears for each of your answers. Only the text your phone heard is sent; no audio.
 */
import { useEffect, useRef, useState } from "react";
import { SCENES, mateCommand, type MateTurn, type Scene } from "@/lib/mate";
import { audioCtx, chime, speak } from "@/lib/audio";
import { audioSession, canRecognise, listen, releaseMic } from "@/lib/listen";
import { loadSettings } from "@/lib/store";
import { polishEn } from "@/lib/growth";
import CreditBadge from "@/components/CreditBadge";
import { meterHeaders, noteCredits } from "@/lib/entitlements";

const OK_KEY = "loopdeck.mate.ok";

export default function Mate() {
  const [on, setOn] = useState<boolean | null>(null);
  // Paid per reply when payments are on (19 Dec): the credits left, and whether they've run out.
  const [metered, setMetered] = useState(false);
  const [credits, setCredits] = useState<number | null>(null);
  const [noCredits, setNoCredits] = useState(false);
  const [ok, setOk] = useState(false);
  const [recognises, setRecognises] = useState(true);
  const [scene, setScene] = useState<Scene | null>(null);
  const [turns, setTurns] = useState<(MateTurn & { tip?: string })[]>([]);
  const [state, setState] = useState<"idle" | "talking" | "listening" | "thinking" | "done">("idle");
  const [typed, setTyped] = useState("");
  const [err, setErr] = useState("");
  const ctrl = useRef<AbortController | null>(null);
  const typedAnswer = useRef<((t: string) => void) | null>(null);

  const [wanted, setWanted] = useState<Scene | null>(null);
  useEffect(() => {
    // Arriving from a street simulation (/mate?scene=cafe): that scene first.
    const q = new URLSearchParams(window.location.search).get("scene");
    if (q && q in SCENES) setWanted(q as Scene);
    setRecognises(canRecognise());
    try {
      setOk(localStorage.getItem(OK_KEY) === "1");
    } catch {
      /* private mode */
    }
    void fetch("/api/spar")
      .then((r) => r.json() as Promise<{ on: boolean; metered?: boolean }>)
      .then((j) => (setOn(j.on), setMetered(!!j.metered)))
      .catch(() => setOn(false));
    return () => ctrl.current?.abort();
  }, []);

  const agree = (v: boolean) => {
    setOk(v);
    try {
      localStorage.setItem(OK_KEY, v ? "1" : "0");
    } catch {
      /* private mode */
    }
  };

  /** Your answer: heard through the mic, or typed where the browser can't recognise speech. */
  const answer = async (signal: AbortSignal): Promise<string> => {
    if (!recognises) {
      setState("listening");
      return new Promise((res) => (typedAnswer.current = res));
    }
    for (let k = 0; k < 2; k++) {
      chime();
      setState("listening");
      const h = await listen({ ms: 9000, signal });
      if (h.voiced >= 10 && h.text.trim()) return h.text.trim();
    }
    return "";
  };

  const start = async (sc: Scene) => {
    ctrl.current?.abort();
    const c = new AbortController();
    ctrl.current = c;
    setScene(sc);
    setErr("");
    let convo: (MateTurn & { tip?: string })[] = [];
    setTurns(convo);
    audioCtx();
    audioSession("play-and-record");
    const s = loadSettings();
    try {
      for (;;) {
        setState("thinking");
        const r = await fetch("/api/spar", { method: "POST", headers: { "content-type": "application/json", ...meterHeaders() }, body: JSON.stringify({ scene: sc, turns: convo.map(({ who, text }) => ({ who, text })) }), signal: c.signal });
        if (r.status === 402) {
          setNoCredits(true);
          throw new Error("Sin créditos");
        }
        const j = (await r.json()) as { reply?: string; meaningEs?: string; tipEs?: string; bridgeEs?: string; stretchEs?: string; done?: boolean; error?: string; credits?: number };
        if (typeof j.credits === "number") (setCredits(j.credits), noteCredits(j.credits));
        if (!j.reply) throw new Error(j.error || "Sin respuesta");
        // The tip is about your last answer: it goes under it.
        if (j.tipEs && convo.length) convo = convo.map((t, i) => (i === convo.length - 1 ? { ...t, tip: j.tipEs } : t));
        convo = [...convo, { who: "mate", text: j.reply }];
        setTurns(convo);
        setState("talking");
        await speak(j.reply, { lang: "en", voice: "local", flavour: s.flavour, rate: s.speed, signal: c.signal });
        if (j.done) break;
        // The Guide whispers in Spanish: a bridge when you froze, or a nudge to make a short answer longer.
        const whisper = j.bridgeEs || j.stretchEs;
        if (whisper) await speak(whisper, { lang: "es", voice: "guide", flavour: s.flavour, rate: 1, signal: c.signal });
        let said = await answer(c.signal);
        // "Más despacio" and "¿qué significa?" are for the app: handled here, not sent, up to twice.
        for (let k = 0; k < 2; k++) {
          const cmd = mateCommand(said);
          if (!cmd) break;
          if (cmd === "meaning" && j.meaningEs) await speak(j.meaningEs, { lang: "es", voice: "guide", flavour: s.flavour, rate: 1, signal: c.signal });
          setState("talking");
          await speak(j.reply, { lang: "en", voice: "local", flavour: s.flavour, rate: cmd === "slower" ? 0.75 : s.speed, signal: c.signal });
          said = await answer(c.signal);
        }
        convo = [...convo, { who: "me", text: said }];
        setTurns(convo);
      }
      setState("done");
    } catch (e) {
      if ((e as Error).name !== "AbortError") setErr((e as Error).message);
      setState("idle");
    } finally {
      releaseMic();
      audioSession("playback");
    }
  };

  const stop = () => {
    ctrl.current?.abort();
    typedAnswer.current = null;
    setState("idle");
  };

  return (
    <>
      <h1>London Mate {metered && <CreditBadge ui="es" credits={credits} />}</h1>
      {noCredits && (
        <p className="flag">
          No te quedan créditos para London Mate. <a href="/unlock">Recargar</a> · o practica gratis con las <a href="/escenas">escenas y llamadas</a>.
        </p>
      )}
      <p className="note">Conversación libre con un londinense de inteligencia artificial. Te habla, contestas en voz alta, te responde. Si te quedas en blanco, te susurra cómo empezar. Di «más despacio» o «¿qué significa?» cuando quieras. Para después del módulo 4.</p>

      {on === false && (
        <section className="card">
          <p>London Mate todavía no está activado en este sitio.</p>
          <p className="note">Mientras tanto, las simulaciones de los módulos 4 y 8 funcionan igual, sin internet.</p>
        </section>
      )}

      {on && (
        <>
          <section className="card">
            <label className="check" style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
              <input type="checkbox" checked={ok} onChange={(e) => agree(e.target.checked)} />
              <span>
                Entiendo que el texto de lo que digo (no el audio, ni mi nombre) se envía a un servicio de IA para que me conteste, y que no se guarda.
              </span>
            </label>
            {!recognises && <p className="note">Este navegador no reconoce la voz: escribirás tus respuestas.</p>}
          </section>

          {ok && state === "idle" && (
            <ul className="links">
              {(Object.keys(SCENES) as Scene[]).sort((a, b) => (a === wanted ? -1 : b === wanted ? 1 : 0)).map((k) => (
                <li key={k}>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      void start(k);
                    }}
                  >
                    <strong>
                      {k === wanted ? "▶ " : ""}
                      {SCENES[k].es}
                    </strong>
                    <small>{k === wanted ? "La escena que acabas de hacer, ahora sin guion" : "Pulsa y ponte los auriculares"}</small>
                  </a>
                </li>
              ))}
            </ul>
          )}

          {scene && (
            <section className="card">
              <h3>{SCENES[scene].es}</h3>
              {turns.map((t, i) => (
                <div key={i} className="seg" style={{ gridTemplateColumns: "1fr" }}>
                  <div>
                    <small>{t.who === "mate" ? "Londoner" : "Tú"}</small>
                    <div>{t.text || "(silencio)"}</div>
                    {t.tip && <p className="flag">💡 {t.tip}</p>}
                    {t.who === "me" && t.text && polishEn(t.text) && <small className="note">Más de Londres: «{polishEn(t.text)}»</small>}
                  </div>
                </div>
              ))}
              <p className="state">{state === "thinking" ? "…" : state === "talking" ? "🔊 Te habla" : state === "listening" ? "🎙️ Tu turno" : state === "done" ? "Conversación terminada" : ""}</p>
              {state === "listening" && !recognises && (
                <div className="row">
                  <input type="text" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Tu respuesta en inglés" maxLength={300} />
                  <button
                    className="btn"
                    onClick={() => {
                      typedAnswer.current?.(typed.trim());
                      typedAnswer.current = null;
                      setTyped("");
                    }}
                  >
                    Enviar
                  </button>
                </div>
              )}
              <div className="row">
                {state !== "idle" && state !== "done" ? (
                  <button className="btn ghost" onClick={stop}>
                    Parar
                  </button>
                ) : (
                  <button className="btn ghost" onClick={() => (setScene(null), setTurns([]), setState("idle"))}>
                    Otra escena
                  </button>
                )}
              </div>
              {err && <p className="flag">{err}</p>}
            </section>
          )}
        </>
      )}
    </>
  );
}
