/** The Medellín Life Pack (1 Jan): the Spanish you need there, every card ending in speech. A pilot, noindex. */
import type { Metadata } from "next";
import { READY_FIRST, SECTIONS } from "@/content/medellin";
import { Areas, Bridge, Comuna13, Eat, Move, Places, Safety } from "@/components/MedellinPack";
import { VoiceNote } from "@/components/CountryPack";
import { PACKS } from "@/content/countries";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Medellín Life Pack (pilot) · Loop Deck", robots: { index: false } };

const BODY: Record<string, () => React.JSX.Element> = { eat: Eat, areas: Areas, c13: Comuna13, move: Move, places: Places, safety: Safety, bridge: Bridge };

export default function Page() {
  const paisa = PACKS.find((p) => p.id === "paisa")!;
  return (
    <section className="mk" lang="en">
      <p>
        <a href="/spanish-world/paisa">← Paisa Spanish</a>
      </p>
      <h1>🇨🇴 Medellín Life Pack</h1>
      <p className="lead">The Spanish you actually need in Medellín: what to order, how to get there, how to ask. Every card ends with you saying it out loud.</p>
      <p className="note">An optional real-world layer: your course stays Spain Spanish, and nothing here replaces it. Each line is labelled where it matters (common in Medellín, across Colombia, more informal).</p>
      <section className="card">
        <h2>Ready first?</h2>
        <p className="small">If you can&apos;t say «más despacio» yet, start here. Then come back.</p>
        <ol className="row med-ready">
          {READY_FIRST.map((r) => (
            <li key={r.href}>
              <a className="rp-chip small" href={r.href}>
                {r.title}
              </a>{" "}
              <span className="small muted">{r.why}</span>
            </li>
          ))}
        </ol>
      </section>
      <VoiceNote pack={paisa} />
      <nav className="row" aria-label="Sections">
        {SECTIONS.map((s) => (
          <a key={s.id} className="rp-chip small" href={`#${s.id}`}>
            {s.title}
          </a>
        ))}
      </nav>
      {SECTIONS.map((s) => {
        const B = BODY[s.id]!;
        return (
          <section key={s.id} id={s.id} className="mk-topic">
            <h2>{s.title}</h2>
            <B />
          </section>
        );
      })}
      <p className="note">Pilot: written from well-known facts and Paisa Spanish features, still to be checked by someone from Medellín. No prices, times or distances: they change, so ask. The 🎙️ listens only when you tap it; Loop Deck keeps no recordings of your voice.</p>
    </section>
  );
}
