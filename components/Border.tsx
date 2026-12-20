"use client";
/**
 * Passport control (19 Dec): choose a trip; your travel card shows your details (in the language you're learning);
 * pick a friendly officer or one in a hurry; answer from the card. Runs on the call engine (it hears you, reacts,
 * ignores its own voice, praises asking for a repeat, lets you type). A stamp for each trip done. Practice only: not a
 * guide to real entry rules.
 */
import { useEffect, useState } from "react";
import CallFinale from "./CallFinale";
import { loadCall } from "@/lib/call";
import type { Trip } from "@/content/border";

const READ_SECS = 60;

const T = {
  en: {
    h: "🛂 Passport control",
    intro: "Pick a trip. Read your travel card, then answer the officer from it. Asking them to repeat is fine: real travellers do.",
    honest: "A practice conversation. Real officers may ask other questions; check the official rules for your own trip.",
    card: "Your travel card",
    labels: { purpose: "Motivo", nights: "Estancia", stay: "Alojamiento", back: "Regreso", bag: "Equipaje" },
    officer: "The officer",
    friendly: "😊 Friendly",
    hurry: "⏩ In a hurry",
    frame: "At the desk",
    back: "← Choose another trip",
    stamped: "Stamped",
    help: "If you don't catch it: «¿Puede repetir, por favor?» · «Más despacio, por favor.»",
    readFirst: "📢 First, read your card aloud in Spanish, all five lines.",
    readTime: (s: string) => `The officer is ready in ${s}`,
    ready: "I'm ready",
    sheet: "🖨️ Pair sheet (print)",
    all: "All",
    count: (n: number, of: number) => `🛂 ${n} of ${of} stamped`,
  },
  es: {
    h: "🛂 Control de pasaportes",
    intro: "Elige un viaje. Lee tu tarjeta de viaje y contesta al agente con esos datos. Pedir que te lo repitan está bien: los viajeros de verdad lo hacen.",
    honest: "Una conversación de práctica. Los agentes de verdad pueden preguntar otras cosas; consulta las normas oficiales para tu viaje.",
    card: "Tu tarjeta de viaje",
    labels: { purpose: "Purpose", nights: "Length of stay", stay: "Staying at", back: "Return", bag: "In your bag" },
    officer: "El agente",
    friendly: "😊 Amable",
    hurry: "⏩ Con prisa",
    frame: "En el control",
    back: "← Elegir otro viaje",
    stamped: "Sellado",
    help: "Si no lo pillas: «Sorry, could you say that again?» · «Could you slow down, please?»",
    readFirst: "📢 Primero, lee tu tarjeta en voz alta en inglés, las cinco líneas.",
    readTime: (s: string) => `El agente estará listo en ${s}`,
    ready: "Ya estoy listo",
    sheet: "🖨️ Hoja para parejas (imprimir)",
    all: "Todos",
    count: (n: number, of: number) => `🛂 ${n} de ${of} sellados`,
  },
};

/**
 * other / start (20 Dec): the Spanish course also lists the English-speaking trips (UK, Ireland, Europe) under "In
 * English"; they open on the English course, where the officer speaks English. ?trip=<id> opens a trip directly.
 */
export default function Border({ c, trips, other, start }: { c: "es" | "en"; title: string; trips: Trip[]; other?: Trip[]; start?: string }) {
  const ui = c === "es" ? "en" : "es";
  const t = T[ui];
  const [pick, setPick] = useState<Trip | null>(null);
  const [hurry, setHurry] = useState(false);
  const [done, setDone] = useState<Record<string, boolean>>({});
  // Filter by region (20 Dec: ten trips on the Spanish course, seven on the English one).
  const [region, setRegion] = useState<string | null>(null);
  const regions = [...new Set(trips.map((x) => x.region))];
  const IN_EN = "In English";
  useEffect(() => {
    const x = start ? trips.find((y) => y.id === start) : undefined;
    if (x) (setPick(x), setPrep(READ_SECS));
  }, [start, trips]);
  const shown = region ? trips.filter((x) => x.region === region) : trips;
  const stamped = trips.filter((x) => done[x.id]).length;
  // Read the card aloud first (19 Dec): a minute to say your own details before the officer speaks. Skippable.
  const [prep, setPrep] = useState(0);
  useEffect(() => {
    if (prep <= 0) return;
    const id = setTimeout(() => setPrep((x) => x - 1), 1000);
    return () => clearTimeout(id);
  }, [prep]);
  const choose = (x: Trip) => (setPick(x), setPrep(READ_SECS));
  const read = () => setDone(Object.fromEntries(trips.map((x) => [x.id, !!loadCall(x.play.id)])));
  useEffect(read, [trips]);

  if (pick)
    return (
      <div className="border-page" lang={ui}>
        <h1>
          {pick.flag} {pick.city}
        </h1>
        <div className="border-top">
          <div className="travel-card" lang={c}>
            <b>🎫 {t.card}</b>
            {(Object.keys(t.labels) as (keyof typeof t.labels)[]).map((k) => (
              <p key={k}>
                <small>{t.labels[k]}</small> {pick.card[k]}
              </p>
            ))}
          </div>
          <div className="border-side">
            <div className="row" role="radiogroup" aria-label={t.officer}>
              <span>{t.officer}:</span>
              <button role="radio" aria-checked={!hurry} className={`rp-chip small ${!hurry ? "on" : ""}`} onClick={() => setHurry(false)}>
                {t.friendly}
              </button>
              <button role="radio" aria-checked={hurry} className={`rp-chip small ${hurry ? "on" : ""}`} onClick={() => setHurry(true)}>
                {t.hurry}
              </button>
            </div>
            <p className="note" lang={c}>
              {t.help}
            </p>
          </div>
        </div>
        {prep > 0 ? (
          <div className="border-read" role="status">
            <p>
              <b>{t.readFirst}</b>
            </p>
            <p className="border-clock" aria-live="off">
              {t.readTime(`${Math.floor(prep / 60)}:${String(prep % 60).padStart(2, "0")}`)}
            </p>
            <button className="btn" onClick={() => setPrep(0)}>
              {t.ready}
            </button>
          </div>
        ) : (
        <CallFinale
          key={`${pick.id}-${hurry}`}
          play={pick.play}
          backHref="/aeropuerto"
          plans={{ 1: pick.play.turns, 3: pick.play.turns, 5: pick.play.turns }}
          embedded={{ back: t.back, onBack: () => (setPick(null), setPrep(0), read()), frame: t.frame, rate: hurry ? 1.15 : 0.9 }}
        />
        )}
        <p className="note noprint">
          <a href={`/tutor/sheet?s=${pick.play.id}`}>{t.sheet}</a>
        </p>
        <p className="note">{t.honest}</p>
      </div>
    );

  return (
    <div className="border-page" lang={ui}>
      <h1>{t.h}</h1>
      <p className="note">{t.intro}</p>
      <div className="trip-bar">
        {regions.length > 1 && (
          <div className="row" role="radiogroup" aria-label={t.h}>
            {[null, ...regions].map((r) => (
              <button key={r ?? "all"} role="radio" aria-checked={region === r} className={`rp-chip small ${region === r ? "on" : ""}`} onClick={() => setRegion(r)}>
                {r ?? t.all} <small>({r ? trips.filter((x) => x.region === r).length : trips.length})</small>
              </button>
            ))}
            {other && other.length > 0 && (
              <button role="radio" aria-checked={region === IN_EN} className={`rp-chip small ${region === IN_EN ? "on" : ""}`} onClick={() => setRegion(IN_EN)}>
                🇬🇧 {IN_EN} <small>({other.length})</small>
              </button>
            )}
          </div>
        )}
        <span className="trip-count">{t.count(stamped, trips.length)}</span>
      </div>
      {region === IN_EN && other && (
        <>
          <p className="note">These trips are on the English course: the officer speaks English, as they would there.</p>
          <div className="trips">
            {other.map((x) => (
              <a key={x.id} className="trip" href={`/aeropuerto?trip=${x.id}`}>
                <span className="trip-flag">{x.flag}</span>
                <b>{x.city}</b>
                <small lang="en">{x.card.purpose}</small>
                <span className="trip-country">In English →</span>
              </a>
            ))}
          </div>
        </>
      )}
      <div className="trips" hidden={region === IN_EN}>
        {shown.map((x) => (
          <button key={x.id} className={`trip ${done[x.id] ? "done" : ""}`} onClick={() => choose(x)}>
            <span className="trip-flag">{x.flag}</span>
            <b>{x.city}</b>
            {x.country !== x.city && x.country !== "UK" && <span className="trip-country">{x.country}</span>}
            <small lang={c}>{x.card.purpose}</small>
            {done[x.id] && <span className="trip-stamp">🛂 {t.stamped}</span>}
          </button>
        ))}
      </div>
      <p className="note">{t.honest}</p>
    </div>
  );
}
