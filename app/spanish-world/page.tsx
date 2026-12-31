/** Spanish around the world (31 Dec): six country packs beside the Spain Spanish course. Pilots, noindex. */
import type { Metadata } from "next";
import { PACKS } from "@/content/countries";
import SixWays from "@/components/SixWays";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Spanish around the world (pilot) · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk-index" lang="en">
      <h1>🌎 Spanish around the world</h1>
      <p className="lead">Your course is Spain Spanish, and almost all of it works everywhere. These packs teach what changes in six countries: the accent, how people say &quot;you&quot;, everyday words, and how a café or a taxi actually sounds.</p>
      <div className="mk-grid">
        {PACKS.map((p) => (
          <a key={p.id} className="mk-card card" href={`/spanish-world/${p.id}`}>
            <span className="rl-icon" aria-hidden="true">
              {p.flag}
            </span>
            <strong>{p.name}</strong>
            <span className="muted small">{p.you.split(".")[0]}.</span>
          </a>
        ))}
      </div>
      <h2>One idea, six countries</h2>
      <SixWays />
      <p className="note">Pilots: written from well-known features of each variety and still to be checked by speakers from each country. Usage varies by region and by person. Voices come from your device: where it has no voice from a country, the pack says so. <a href="/dialects?c=es">The accent room →</a></p>
    </section>
  );
}
