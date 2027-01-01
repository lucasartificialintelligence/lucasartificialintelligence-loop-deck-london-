"use client";
/**
 * A life pack (1 Jan, the seventh set #11–17): the Medellín pattern for London, Madrid, Barcelona, interviews,
 * football and the seasons. Every card ends in speech. The 🎙️ listens only when you tap it; Loop Deck keeps no
 * recordings of your voice.
 */
import { useEffect, useRef, useState } from "react";
import { speak } from "@/lib/audio";
import { SayCheck } from "@/components/MakePlay";
import type { Card } from "@/content/medellin";
import type { LifePack } from "@/content/life-packs";

function useSay(lang: "en" | "es") {
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);
  return (t: string, rate = 0.92) => {
    ctl.current?.abort();
    ctl.current = new AbortController();
    void speak(t, { lang, voice: "a", sex: "f", flavour: lang === "es" ? "spain" : "neutral", rate, signal: ctl.current.signal }).catch(() => {});
  };
}

export default function LifePackView({ pack }: { pack: LifePack }) {
  const lang = pack.course;
  const ui = lang === "es" ? "en" : "es";
  const say = useSay(lang);
  const T = ui === "en" ? { hear: "1 · Hear it", say: "2 · Say it", fast: "3 · Hear it fast", say2: "4 · Say it", next: "Next →", again: "Again", fastFirst: "1 · Hear it fast, then slower", sayIt: "Say it" } : { hear: "1 · Óyelo", say: "2 · Dilo", fast: "3 · Óyelo rápido", say2: "4 · Dilo", next: "Siguiente →", again: "Otra vez", fastFirst: "1 · Óyelo rápido, luego más despacio", sayIt: "Dilo" };
  const Btn = ({ t, rate, icon }: { t: string; rate: number; icon: string }) => (
    <button className="linklike small" aria-label={`${ui === "en" ? "Hear" : "Oír"}: ${t}`} onClick={() => say(t, rate)}>
      {icon}
    </button>
  );
  const Line = ({ p, fast }: { p: [string, string]; fast?: boolean }) => (
    <>
      <b lang={lang}>{p[0]}</b> <Btn t={p[0]} rate={fast ? 1.12 : 0.92} icon={fast ? "⏩" : "🔊"} /> {fast && <Btn t={p[0]} rate={0.7} icon="🐢" />} <span className="muted small">· {p[1]}</span>
    </>
  );
  function CardView({ card }: { card: Card }) {
    const [step, setStep] = useState(0);
    const steps = [
      { label: T.hear, p: card.hear, speak: false, fast: false },
      { label: T.say, p: card.say, speak: true, fast: false },
      { label: T.fast, p: card.fast, speak: false, fast: true },
      { label: T.say2, p: card.problem, speak: true, fast: false },
    ];
    return (
      <article className="card med-card" id={`${pack.id}-${card.id}`}>
        <h3>{card.title}</h3>
        {card.note && <p className="small muted">{card.note}</p>}
        <ol className="med-steps">
          {steps.slice(0, step + 1).map((s) => (
            <li key={s.label}>
              <span className="small muted">{s.label}</span>
              <br />
              <Line p={s.p} fast={s.fast} />
              {s.speak && <SayCheck target={s.p[0]} lang={lang} ui={ui} />}
            </li>
          ))}
        </ol>
        {step < 3 ? (
          <button className="btn small" onClick={() => setStep(step + 1)}>
            {T.next}
          </button>
        ) : (
          <button className="linklike small" onClick={() => setStep(0)}>
            {T.again}
          </button>
        )}
      </article>
    );
  }
  return (
    <>
      <nav className="row" aria-label={ui === "en" ? "Sections" : "Secciones"}>
        {pack.sections.map((s) => (
          <a key={s.id} className="rp-chip small" href={`#${s.id}`}>
            {s.title}
          </a>
        ))}
      </nav>
      {pack.sections.map((s) => (
        <section key={s.id} id={s.id} className="mk-topic">
          <h2>{s.title}</h2>
          {s.cards && <div className="mk-grid">{s.cards.map((cd) => <CardView key={cd.id} card={cd} />)}</div>}
          {s.groups?.map((g) => (
            <section key={g.title} className="card">
              <h3>{g.title}</h3>
              {g.fast && (
                <>
                  <p className="small muted">{T.fastFirst}</p>
                  <ul className="pack-list">
                    {g.fast.map((p) => (
                      <li key={p[0]}>
                        <Line p={p} fast />
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <p className="small muted">{g.fast ? "2 · " : ""}{T.sayIt}</p>
              <ul className="pack-list">
                {g.lines.map((p) => (
                  <li key={p[0]}>
                    <Line p={p} />
                    <SayCheck target={p[0]} lang={lang} ui={ui} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </section>
      ))}
    </>
  );
}
