"use client";
/**
 * The listening room (26 Dec, #14 and #15): a line from the films at slow, normal or fast speed, with the key words to
 * fill in. On the Spanish course, pick the accent: Spain, Mexico, Argentina, the Andes or the Caribbean, from the
 * device's own voices.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { ACCENTS, SPEEDS, listenLines } from "@/lib/listen-lines";
import { tokens } from "@/content/readings";
import { checkGap, gapHint, splitToken } from "@/lib/gapfill";
import { speak, chime } from "@/lib/audio";

const T = {
  en: { title: "Listening room", lead: "A line from the films. Listen at the speed you like, then fill the gaps. Go faster when slow gets easy.", speed: "Speed", accent: "Accent", play: "🔊 Play", check: "Check", show: "Show me", next: "Next line", from: "From", score: (r: number, n: number) => `${r} of ${n} gaps`, voices: "Accents use your device's own voices. If it hasn't got one, you'll hear the nearest it has.", accentNote: "" },
  es: { title: "Sala de escucha", lead: "Una frase de los cortos. Escúchala a la velocidad que quieras y rellena los huecos. Cuando despacio sea fácil, sube la velocidad.", speed: "Velocidad", accent: "Acento", play: "🔊 Escuchar", check: "Comprobar", show: "Enséñamela", next: "Otra frase", from: "De", score: (r: number, n: number) => `${r} de ${n} huecos`, voices: "Las voces son las de tu dispositivo.", accentNote: "" },
};

export default function ListeningRoom({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const t = T[ui];
  const lines = useMemo(() => listenLines(course), [course]);
  const [i, setI] = useState(0);
  const [rate, setRate] = useState(1);
  const [flavour, setFlavour] = useState<string>(course === "es" ? "spain" : "neutral");
  const [typed, setTyped] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const [tally, setTally] = useState({ r: 0, n: 0 });
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => setI(Math.floor(Math.random() * lines.length)), [lines]);
  useEffect(() => () => ctl.current?.abort(), []);
  const l = lines[i]!;
  const tk = tokens(l.text);
  const play = () => {
    ctl.current?.abort();
    const a = new AbortController();
    ctl.current = a;
    void speak(l.text, { lang: course, voice: "a", sex: "f", flavour: flavour as "spain", rate, signal: a.signal }).catch(() => {});
  };
  const check = () => {
    setChecked(true);
    const r = l.gaps.filter((g) => checkGap(typed[g] ?? "", splitToken(tk[g]!.w).word) !== "wrong").length;
    if (r === l.gaps.length) chime();
    setTally((x) => ({ r: x.r + r, n: x.n + l.gaps.length }));
  };
  const next = () => {
    setTyped({});
    setChecked(false);
    setI((k) => (k + 7) % lines.length);
  };
  return (
    <section className="lroom">
      <h1>🎧 {t.title}</h1>
      <p>{t.lead}</p>
      <div className="lroom-bar">
        <span role="group" aria-label={t.speed} className="pidx-kinds">
          <b>{t.speed}:</b>{" "}
          {SPEEDS.map((s) => (
            <button key={s.rate} type="button" aria-pressed={rate === s.rate} onClick={() => setRate(s.rate)}>
              {s[ui]} ×{s.rate}
            </button>
          ))}
        </span>
        {course === "es" && (
          <label>
            <b>{t.accent}:</b>{" "}
            <select value={flavour} onChange={(e) => setFlavour(e.target.value)}>
              {ACCENTS.map((a) => (
                <option key={a.flavour} value={a.flavour}>
                  {a[ui]}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      <div className="rvq-card">
        <p className="rvq-actions">
          <button type="button" className="btn" onClick={play}>
            {t.play}
          </button>
        </p>
        <p className="lroom-line" lang={course}>
          {tk.map((w, k) => {
            if (!l.gaps.includes(k)) return <span key={k}>{w.w} </span>;
            const p = splitToken(w.w);
            const mark = checked ? checkGap(typed[k] ?? "", p.word) : null;
            return (
              <span key={k}>
                {p.lead}
                <input
                  className={`lroom-gap ${mark ? (mark === "wrong" ? "plc-bad" : "plc-good") : ""}`}
                  size={Math.max(3, p.word.length)}
                  value={checked && mark === "wrong" ? p.word : (typed[k] ?? "")}
                  placeholder={gapHint(p.word)}
                  aria-label={gapHint(p.word)}
                  readOnly={checked}
                  onChange={(e) => setTyped((x) => ({ ...x, [k]: e.target.value }))}
                  onKeyDown={(e) => e.key === "Enter" && !checked && check()}
                />
                {p.tail}{" "}
              </span>
            );
          })}
        </p>
        {checked && <p className="muted">{l.tr}</p>}
        <p className="rvq-actions">
          {!checked ? (
            <>
              <button type="button" className="btn" onClick={check}>
                {t.check}
              </button>
              <button type="button" className="btn ghost" onClick={() => (setChecked(true), setTally((x) => ({ ...x, n: x.n + l.gaps.length })))}>
                {t.show}
              </button>
            </>
          ) : (
            <button type="button" className="btn" onClick={next}>
              {t.next}
            </button>
          )}
        </p>
        <p className="muted small">
          {t.from}: {l.from} · {l.level} · {t.score(tally.r, tally.n)}
        </p>
      </div>
      <p className="muted small">{t.voices}</p>
    </section>
  );
}
