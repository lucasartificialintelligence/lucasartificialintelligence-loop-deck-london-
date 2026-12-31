"use client";
/**
 * Tools across the country packs (31 Dec, language packs #5, #19–21, #24, #30): "I'm going to…", the Spain→country
 * converter, the accent detective, and drills for vos, usted/ustedes and the simple past. English or Spanish screens.
 */
import { useEffect, useMemo, useState } from "react";
import { PACKS, inName } from "@/content/countries";
import { canDo, convert, detectiveRounds, PAST, USTED, USTEDES, VOS, VOS_COUNTRIES } from "@/content/pack-tools";
import { readDestination, saveDestination } from "@/lib/packs";
import { useCountrySay, type PUi } from "@/components/CountryPack";
import type { Country } from "@/lib/audio";

const packOf = (id: Country) => PACKS.find((p) => p.id === id)!;

export function DestinationPicker({ ui = "en" }: { ui?: PUi }) {
  const [d, setD] = useState<Country | "">("");
  useEffect(() => setD(readDestination()), []);
  const p = d ? packOf(d) : null;
  return (
    <div className="card">
      <label>
        ✈️ {ui === "es" ? "Me voy a…" : "I'm going to…"}{" "}
        <select
          value={d}
          onChange={(e) => {
            const v = e.target.value as Country | "";
            setD(v);
            saveDestination(v);
          }}
        >
          <option value="">{ui === "es" ? "Elige un país" : "Choose a country"}</option>
          {PACKS.map((x) => (
            <option key={x.id} value={x.id}>
              {x.flag} {ui === "es" ? x.nameEs : x.name}
            </option>
          ))}
        </select>
      </label>
      {p && (
        <p>
          <a href={`/spanish-world/${p.id}${ui === "es" ? "?ui=es" : ""}`}>
            {p.flag} {ui === "es" ? `Tu paquete: ${p.nameEs} →` : `Your pack: ${inName(p)} →`}
          </a>{" "}
          · <a href="/trip?c=es">{ui === "es" ? "Cuenta atrás del viaje" : "Trip countdown"} →</a>
        </p>
      )}
      <p className="small muted">{ui === "es" ? "Se guarda solo en este dispositivo." : "Kept on this device only."}</p>
    </div>
  );
}

/** Shown in the trip countdown: the pack for where you're going. */
export function DestinationLink() {
  const [d, setD] = useState<Country | "">("");
  useEffect(() => setD(readDestination()), []);
  if (!d) return <p className="small"><a href="/spanish-world">🌎 Going to Latin America? Pick your country →</a></p>;
  const p = packOf(d);
  return (
    <p className="card">
      {p.flag} Going to {inName(p)}: <a href={`/spanish-world/${p.id}`}>do its pack before you go</a>, starting with greetings and money, and the boss level the week before.
    </p>
  );
}

export function Converter({ ui = "en" }: { ui?: PUi }) {
  const [q, setQ] = useState("");
  const hits = useMemo(() => convert(q), [q]);
  return (
    <div className="card">
      <label>
        🇪🇸→🌎 {ui === "es" ? "Escribe una palabra de España (o en inglés)" : "Type a Spain Spanish word (or English)"}{" "}
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={ui === "es" ? "autobús, guay, dinero…" : "autobús, cool, money…"} />
      </label>
      {q.length >= 2 && !hits.length && <p className="small">{ui === "es" ? "No está en los paquetes todavía." : "Not in the packs yet."}</p>}
      {hits.map((h) => (
        <div key={h.from}>
          <p>
            <b lang="es">{h.from}</b>
          </p>
          <ul className="pack-list">
            {h.to.map((c) => (
              <li key={c.id}>
                {c.flag} {c.name}: <span lang="es">{c.say}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function DetectivePlay({ line, c, ui }: { line: string; c: Country; ui: PUi }) {
  const say = useCountrySay(c);
  return (
    <button className="btn small" onClick={() => void say(line)}>
      🔊 {ui === "es" ? "Escuchar" : "Listen"}
    </button>
  );
}

export function Detective({ ui = "en" }: { ui?: PUi }) {
  const [seed, setSeed] = useState(1);
  useEffect(() => setSeed(Math.floor(Math.random() * 1e9)), []);
  const rounds = useMemo(() => detectiveRounds(seed), [seed]);
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<Country | null>(null);
  const [score, setScore] = useState(0);
  const r = rounds[i];
  if (!r)
    return (
      <p className="card">
        🕵️ {score}/{rounds.length}.{" "}
        <button className="linklike" onClick={() => (setSeed(seed + 1), setI(0), setScore(0), setPick(null))}>
          {ui === "es" ? "Otra ronda" : "Another round"}
        </button>
      </p>
    );
  const right = packOf(r.answer);
  return (
    <div className="card">
      <p className="small muted">
        {i + 1}/{rounds.length} · {ui === "es" ? "Pistas: las palabras y, si tu dispositivo tiene la voz, el sonido." : "Clues: the words, and the sound where your device has that country's voice."}
      </p>
      <p className="mk-huge" lang="es">
        {r.line}
      </p>
      <DetectivePlay line={r.line} c={r.answer} ui={ui} />
      <div className="row">
        {r.choices.map((c) => {
          const p = packOf(c);
          return (
            <button
              key={c}
              className={`rp-chip ${pick && c === r.answer ? "on" : ""}`}
              disabled={!!pick}
              onClick={() => {
                setPick(c);
                if (c === r.answer) setScore(score + 1);
              }}
            >
              {p.flag} {ui === "es" ? p.nameEs : p.name}
            </button>
          );
        })}
      </div>
      {pick && (
        <p aria-live="polite">
          {pick === r.answer ? "✅" : "❌"} {right.flag} {ui === "es" ? right.nameEs : right.name}.{" "}
          <button className="btn small" onClick={() => (setI(i + 1), setPick(null))}>
            {ui === "es" ? "Siguiente →" : "Next →"}
          </button>
        </p>
      )}
    </div>
  );
}

/** A quiz over pairs: see one form, pick the other. */
function PairQuiz({ items, ask, answer, gloss, ui }: { items: { a: string; b: string; en: string }[]; ask: string; answer: string; gloss: boolean; ui: PUi }) {
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);
  const it = items[i % items.length]!;
  return (
    <div className="card">
      <p className="small muted">
        {ask} → {answer}
      </p>
      <p className="mk-huge" lang="es">
        {it.a}
      </p>
      {gloss && <p className="small">{it.en}</p>}
      {shown ? (
        <p>
          <b lang="es">{it.b}</b>{" "}
          <button className="btn small" onClick={() => (setI(i + 1), setShown(false))}>
            {ui === "es" ? "Siguiente →" : "Next →"}
          </button>
        </p>
      ) : (
        <button className="btn small" onClick={() => setShown(true)}>
          {ui === "es" ? "Ver la respuesta" : "Show the answer"}
        </button>
      )}
    </div>
  );
}

export function VosTrainer({ ui = "en" }: { ui?: PUi }) {
  const say = useCountrySay("ar");
  return (
    <>
      <p>
        {ui === "es" ? "Se usa vos en Argentina, Uruguay, la región paisa, Costa Rica y Guatemala, entre otros:" : "Vos is used in Argentina, Uruguay, the Paisa region, Costa Rica and Guatemala, among others:"} {VOS_COUNTRIES.map((c) => packOf(c).flag).join(" ")}.{" "}
        {ui === "es" ? "En Chile, en lo informal, se oye otra forma con tú: «¿querís?»." : "In Chile, casual speech has its own form with tú: «¿querís?»."}
      </p>
      <div className="six-scroll" tabIndex={0} role="region" aria-label="Vos">
        <table className="log">
          <thead>
            <tr>
              <th />
              <th>tú</th>
              <th>vos</th>
              <th>{ui === "es" ? "imperativo tú" : "tú command"}</th>
              <th>{ui === "es" ? "imperativo vos" : "vos command"}</th>
              <th>🇨🇱 {ui === "es" ? "Chile (informal)" : "Chile (casual)"}</th>
            </tr>
          </thead>
          <tbody lang="es">
            {VOS.map((v) => (
              <tr key={v.inf}>
                <th>
                  {v.inf} <span className="small muted" lang="en">{v.means}</span>
                </th>
                <td>{v.tu}</td>
                <td>
                  <b>{v.vos}</b>{" "}
                  <button className="linklike small" aria-label={`Hear: vos ${v.vos}`} onClick={() => void say(`vos ${v.vos}`)}>
                    🔊
                  </button>
                </td>
                <td>{v.tuImp}</td>
                <td>
                  <b>{v.vosImp}</b>
                </td>
                <td>{v.chile}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <PairQuiz items={VOS.map((v) => ({ a: `tú ${v.tu}`, b: `vos ${v.vos}`, en: v.means }))} ask="tú" answer="vos" gloss ui={ui} />
    </>
  );
}

export function UstedDrill({ ui = "en" }: { ui?: PUi }) {
  return (
    <>
      <PairQuiz items={USTED.map((u) => ({ a: u.tu, b: u.usted, en: u.en }))} ask="tú" answer="usted" gloss ui={ui} />
      <PairQuiz items={USTEDES.map((u) => ({ a: u.spain, b: u.americas, en: u.en }))} ask={ui === "es" ? "vosotros (España)" : "vosotros (Spain)"} answer={ui === "es" ? "ustedes (América)" : "ustedes (the Americas)"} gloss ui={ui} />
    </>
  );
}

export function PastDrill({ ui = "en" }: { ui?: PUi }) {
  return (
    <>
      <p>{ui === "es" ? "Para algo de hoy, en España se suele decir «he comido»; en gran parte de América, «comí»." : "For something that happened today, Spain usually says «he comido»; much of the Americas says «comí»."}</p>
      <PairQuiz items={PAST.map((u) => ({ a: u.spain, b: u.americas, en: u.en }))} ask={ui === "es" ? "España" : "Spain"} answer={ui === "es" ? "América" : "the Americas"} gloss ui={ui} />
    </>
  );
}

const CANDO_KEY = "loopdeck.packCanDo";
/** #33 Can-do statements for where you're going, ticked on this device. */
export function DestinationCanDo() {
  const [d, setD] = useState<Country | "">("");
  const [ticks, setTicks] = useState<Record<string, boolean>>({});
  useEffect(() => {
    setD(readDestination());
    try {
      setTicks(JSON.parse(localStorage.getItem(CANDO_KEY) || "{}"));
    } catch {
      /* nothing kept */
    }
  }, []);
  if (!d) return <p className="small"><a href="/spanish-world">🌎 Pick the country you're going to and its can-do list appears here →</a></p>;
  const p = packOf(d);
  return (
    <section className="card">
      <h2>
        {p.flag} {inName(p)}
      </h2>
      <ul className="pack-list">
        {canDo(p).map((c) => {
          const k = `${d}:${c.en}`;
          return (
            <li key={k}>
              <label>
                <input
                  type="checkbox"
                  checked={!!ticks[k]}
                  onChange={(e) => {
                    const n = { ...ticks, [k]: e.target.checked };
                    setTicks(n);
                    try {
                      localStorage.setItem(CANDO_KEY, JSON.stringify(n));
                    } catch {
                      /* not kept */
                    }
                  }}
                />{" "}
                {c.en}
              </label>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
