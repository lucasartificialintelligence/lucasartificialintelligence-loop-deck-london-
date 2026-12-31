"use client";
/**
 * One country pack (31 Dec): accent, "you", everyday words, three lessons and two scenes, spoken in that country's
 * voice when the device has one, and honest when it doesn't. The 🎙️ check listens only on a tap; Loop Deck keeps no
 * recordings of your voice. Answers are checked as Spanish: any accent counts.
 */
import { useEffect, useRef, useState } from "react";
import { hasCountryVoice, speak, type Country } from "@/lib/audio";
import { SayCheck } from "@/components/MakePlay";
import { inName, type Pack } from "@/content/countries";

export function useCountrySay(country: Country) {
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);
  return (t: string, rate = 0.92) => {
    ctl.current?.abort();
    ctl.current = new AbortController();
    return speak(t, { lang: "es", voice: "a", sex: "f", flavour: country, rate, signal: ctl.current.signal }).catch(() => {});
  };
}

export function VoiceNote({ pack }: { pack: Pack }) {
  const [has, setHas] = useState<boolean | null>(null);
  useEffect(() => {
    if (typeof speechSynthesis === "undefined") return setHas(false);
    const check = () => setHas(hasCountryVoice(pack.voiceTag));
    check();
    speechSynthesis.addEventListener("voiceschanged", check);
    return () => speechSynthesis.removeEventListener("voiceschanged", check);
  }, [pack.voiceTag]);
  if (has === null) return null;
  if (pack.voiceNote)
    return (
      <p className="card">
        🔊 {pack.voiceNote} {has ? "This device has a Colombian voice." : "This device has no Colombian voice either, so you'll hear another Spanish one."}{" "}
        <a href="/voices?c=es">Voice check →</a>
      </p>
    );
  return has ? (
    <p className="card">🔊 This device has a voice from {inName(pack)}: you&apos;ll hear the local accent.</p>
  ) : (
    <p className="card">
      🔊 This device has no voice from {inName(pack)}, so you&apos;ll hear the nearest Spanish voice it has, which won&apos;t have the local accent. Use the accent notes below, and try another browser (Microsoft Edge often has the widest choice) or add a voice in your phone&apos;s settings.{" "}
      <a href="/voices?c=es">Voice check →</a>
    </p>
  );
}

const Say = ({ t, country }: { t: string; country: Country }) => {
  const say = useCountrySay(country);
  return (
    <button className="linklike small" aria-label={`Hear: ${t}`} onClick={() => void say(t)}>
      🔊
    </button>
  );
};

export function CountryPack({ pack }: { pack: Pack }) {
  const [scene, setScene] = useState(0);
  const [step, setStep] = useState(0);
  const say = useCountrySay(pack.id);
  const sc = pack.scenes[scene]!;
  const st = sc.steps[step];
  return (
    <>
      <VoiceNote pack={pack} />
      <section className="card">
        <h2>👂 The accent</h2>
        <ul className="pack-list">
          {pack.accent.map((a) => (
            <li key={a.feature}>
              <b>{a.feature}</b>: <span lang="es">{a.example}</span> <Say t={a.example.split(" · ")[0]!.split(",")[0]!} country={pack.id} /> → {a.sounds}
            </li>
          ))}
        </ul>
      </section>
      <section className="card">
        <h2>🫵 Saying &quot;you&quot;</h2>
        <p>{pack.you}</p>
      </section>
      <section className="card">
        <h2>📖 Everyday words</h2>
        <table className="log pack-words">
          <thead>
            <tr>
              <th>{pack.name}</th>
              <th>Means</th>
              <th>In Spain</th>
            </tr>
          </thead>
          <tbody>
            {pack.words.map((w) => (
              <tr key={w.word}>
                <td lang="es">
                  <b>{w.word}</b>
                  <br />
                  <span className="small">
                    {w.line} <Say t={w.line} country={pack.id} />
                  </span>
                </td>
                <td>{w.means}</td>
                <td lang="es" className="muted">
                  {w.spain}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      {pack.lessons.map((l, k) => (
        <section key={l.title} className="mk-topic">
          <h2>
            Lesson {k + 1} · {l.title}
          </h2>
          <ul className="mine-list">
            {l.lines.map(([es, en]) => (
              <li key={es} className="card">
                <p>
                  <b lang="es">{es}</b> <Say t={es} country={pack.id} /> <span className="muted small">· {en}</span>
                </p>
                <SayCheck target={es} lang="es" ui="en" />
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="card">
        <h2>🌍 Real life</h2>
        <div className="row mk-modes">
          {pack.scenes.map((x, k) => (
            <button key={x.title} className={`rp-chip small ${k === scene ? "on" : ""}`} onClick={() => (setScene(k), setStep(0))}>
              {x.title}
            </button>
          ))}
        </div>
        {st ? (
          <div className="rl-step">
            <p className="rl-them" lang="es">
              🗣️ {st.them}{" "}
              <button className="linklike small" onClick={() => void say(st.them)}>
                🔊
              </button>{" "}
              <button className="linklike small" onClick={() => void say(st.them, 0.7)}>
                🐢
              </button>
            </p>
            <p className="rl-hint">👉 {st.hint}</p>
            <details>
              <summary className="small">Show me a way to say it</summary>
              <p lang="es">
                <b>{st.you}</b> <Say t={st.you} country={pack.id} />
              </p>
            </details>
            <SayCheck key={`${scene}-${step}`} target={st.you} lang="es" ui="en" />
            <button className="btn small" onClick={() => setStep(step + 1)}>
              Next →
            </button>
          </div>
        ) : (
          <p>
            🎉 Done.{" "}
            <button className="linklike" onClick={() => setStep(0)}>
              Again
            </button>
          </p>
        )}
      </section>
    </>
  );
}
