"use client";
/**
 * Sound mix-ups (26 Dec, #11): pairs that change meaning with one sound. Hear both, read the tip, play "which one?",
 * then say one and see which word the phone heard. The phone's estimate; only the words are compared.
 */
import { useEffect, useRef, useState } from "react";
import { MIXUPS, type Mix } from "@/content/mixups";
import { speak, chime, ding } from "@/lib/audio";
import { MIC_NOTE, micOk, hearFree } from "@/lib/say-check";
import { primeMic, releaseMic, micReason } from "@/lib/listen";
import { addCards } from "@/lib/review";
import { IN_A_SENTENCE } from "@/content/in-a-sentence";
import { SayCheck } from "@/components/MakePlay";

const T = {
  en: { title: "Sound mix-ups", lead: "One sound can turn «but» into «dog». Hear each pair, read the tip, then test your ear and your voice.", game: "🎧 Which one did you hear?", play: "Play one", again: "🔊 Again", right: "✓ Yes", wrong: (w: string) => `It was «${w}».`, say: (w: string) => `🎙️ Say «${w}»`, heard: (w: string) => `The phone heard «${w}».`, both: "The phone heard something else: try again, a little slower.", score: (r: number, n: number) => `${r} of ${n}`, listening: "Listening…", tip: "Tip", a: "🔊 A", b: "🔊 B", x: "🔊 Which one? (X)", slow: "🐢 Slower", normal: "Normal speed", hard: "Can't hear it yet? That's normal. Watch the mouth: ", hardAfter: "Listen to A and B a few times, then try X again." },
  es: { title: "Sonidos que se confunden", lead: "Un sonido puede convertir «barco» en «oveja». Escucha cada pareja, lee el truco y pon a prueba tu oído y tu voz.", game: "🎧 ¿Cuál has oído?", play: "Pon una", again: "🔊 Otra vez", right: "✓ Sí", wrong: (w: string) => `Era «${w}».`, say: (w: string) => `🎙️ Di «${w}»`, heard: (w: string) => `El móvil ha oído «${w}».`, both: "El móvil ha oído otra cosa: prueba otra vez, un poco más despacio.", score: (r: number, n: number) => `${r} de ${n}`, listening: "Te escucho…", tip: "Truco", a: "🔊 A", b: "🔊 B", x: "🔊 ¿Cuál es? (X)", slow: "🐢 Más despacio", normal: "Velocidad normal", hard: "¿Aún no oyes la diferencia? Es normal. Fíjate en la boca: ", hardAfter: "Escucha A y B varias veces y vuelve a probar con X." },
};

const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function MixupTable({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const t = T[ui];
  const pairs = MIXUPS[course];
  const ctl = useRef<AbortController | null>(null);
  const [q, setQ] = useState<{ m: Mix; which: "a" | "b"; pick?: "a" | "b" } | null>(null);
  const [score, setScore] = useState({ r: 0, n: 0 });
  const [said, setSaid] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState("");
  // 27 Dec (Gemini review): slower speed, two voices, and a hint after two misses on the same pair.
  const [slow, setSlow] = useState(false);
  const [misses, setMisses] = useState<Record<string, number>>({});
  useEffect(() => () => (ctl.current?.abort(), releaseMic()), []);
  const fresh = () => {
    ctl.current?.abort();
    const a = new AbortController();
    ctl.current = a;
    return a;
  };
  const hear = (w: string, alt = false) => void speak(w, { lang: course, voice: alt ? "b" : "a", sex: alt ? "m" : "f", flavour: course === "es" ? "spain" : "neutral", rate: slow ? 0.65 : 0.85, signal: fresh().signal }).catch(() => {});
  const next = () => {
    const game = pairs.filter((m) => !m.same);
    const m = game[Math.floor(Math.random() * game.length)]!;
    const which = Math.random() < 0.5 ? "a" : "b";
    setQ({ m, which });
    hear(m[which], Math.random() < 0.5);
  };
  const pick = (p: "a" | "b") => {
    if (!q || q.pick) return;
    const ok = p === q.which;
    (ok ? chime : ding)();
    setScore((s) => ({ r: s.r + (ok ? 1 : 0), n: s.n + 1 }));
    setQ({ ...q, pick: p });
    if (!ok) {
      setMisses((x) => ({ ...x, [q.m.id]: (x[q.m.id] ?? 0) + 1 }));
      // The pair you mixed up comes back in your review (27 Dec, review #26).
      addCards([{ course, prompt: `${q.m.am} / ${q.m.bm}`, model: `${q.m.a}, ${q.m.b}`, from: t.title, href: `/mixups${course === "es" ? "?c=es" : ""}`, src: "class" }], { again: true });
    }
  };
  const sayIt = async (m: Mix, w: "a" | "b") => {
    setBusy(m.id + w);
    try {
      await primeMic();
      const h = fold(await hearFree(course, { signal: fresh().signal, ms: 4000 }));
      const got = h.split(/\s+/).includes(fold(m[w])) ? m[w] : h.split(/\s+/).includes(fold(m[w === "a" ? "b" : "a"])) ? m[w === "a" ? "b" : "a"] : h ? `~${h}` : "";
      setSaid((s) => ({ ...s, [m.id]: got }));
      if (got === m[w]) chime();
    } catch (e) {
      setSaid((s) => ({ ...s, [m.id]: `!${micReason(String((e as Error)?.message ?? e), ui)}` }));
    } finally {
      setBusy("");
    }
  };
  return (
    <section className="mix">
      <h1>👂 {t.title}</h1>
      <p>{t.lead}</p>
      <div className="mix-game">
        <h2>{t.game}</h2>
        {!q ? (
          <button type="button" className="btn" onClick={next}>
            {t.play}
          </button>
        ) : (
          <>
            <p className="rvq-actions">
              <button type="button" className="btn ghost small" onClick={() => hear(q.m.a)}>
                {t.a}: {q.m.a}
              </button>
              <button type="button" className="btn ghost small" onClick={() => hear(q.m.b)}>
                {t.b}: {q.m.b}
              </button>
              <button type="button" className="btn small" onClick={() => hear(q.m[q.which], Math.random() < 0.5)}>
                {t.x}
              </button>
              <button type="button" className="btn ghost small" aria-pressed={slow} onClick={() => setSlow((v) => !v)}>
                {slow ? t.normal : t.slow}
              </button>
            </p>
            <p className="rvq-actions">
              {(["a", "b"] as const).map((k) => (
                <button key={k} type="button" className={`btn ${q.pick ? (k === q.which ? "plc-good" : k === q.pick ? "plc-bad" : "") : ""}`} onClick={() => pick(k)} lang={course}>
                  {q.m[k]} <small>({k === "a" ? q.m.am : q.m.bm})</small>
                </button>
              ))}
            </p>
            {q.pick && (
              <p>
                <b>{q.pick === q.which ? t.right : t.wrong(q.m[q.which])}</b> {q.m.tip}{" "}
                <button type="button" className="btn small" onClick={next}>
                  {t.play}
                </button>
              </p>
            )}
            {(misses[q.m.id] ?? 0) >= 2 && (
              <p className="mix-hint">
                {t.hard}
                {q.m.tip} {t.hardAfter}
              </p>
            )}
            <p className="muted">{t.score(score.r, score.n)}</p>
          </>
        )}
      </div>
      <div className="mix-grid">
        {pairs.map((m) => {
          const s = said[m.id];
          return (
            <article key={m.id} className="mix-card">
              <div className="mix-pair" lang={course}>
                {(["a", "b"] as const).map((k) => (
                  <button key={k} type="button" className="mix-word" onClick={() => hear(m[k])}>
                    🔊 <b>{m[k]}</b>
                    <small lang={ui}>{k === "a" ? m.am : m.bm}</small>
                  </button>
                ))}
              </div>
              <p className="mix-tip">
                <b>{t.tip}:</b> {m.tip}
              </p>
              {/* 1 Jan (#15): the sound inside a real line, so it survives normal speech. */}
              {IN_A_SENTENCE[m.id] && (
                <div className="mix-sentence">
                  <p>
                    <b>{ui === "en" ? "Now in a sentence" : "Ahora en una frase"}:</b>{" "}
                    <span lang={course}>{IN_A_SENTENCE[m.id]![0]}</span>{" "}
                    <button type="button" className="linklike small" aria-label={`${ui === "en" ? "Hear" : "Oír"}: ${IN_A_SENTENCE[m.id]![0]}`} onClick={() => hear(IN_A_SENTENCE[m.id]![0])}>
                      🔊
                    </button>{" "}
                    <span className="muted small">· {IN_A_SENTENCE[m.id]![1]}</span>
                  </p>
                  <SayCheck target={IN_A_SENTENCE[m.id]![0]} lang={course} ui={ui} />
                </div>
              )}
              {micOk() && (
                <p className="rvq-actions">
                  {(["a", "b"] as const)
                    .filter((k) => !(m.same && k === "b" && m.id === "spain"))
                    .map((k) => (
                      <button key={k} type="button" className="btn ghost small" disabled={!!busy} onClick={() => void sayIt(m, k)}>
                        {busy === m.id + k ? t.listening : t.say(m[k])}
                      </button>
                    ))}
                </p>
              )}
              {s && <p className="muted">{s.startsWith("!") ? s.slice(1) : s.startsWith("~") ? `${t.both} (${s.slice(1)})` : t.heard(s)}</p>}
            </article>
          );
        })}
      </div>
      <p className="muted small">{MIC_NOTE[ui]}</p>
    </section>
  );
}
