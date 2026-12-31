/** Teacher's guide to the country packs, with exchange-class scripts (31 Dec, language packs #36–37). */
import type { Metadata } from "next";
import { PACKS, inName } from "@/content/countries";
import { EXTRA } from "@/content/countries-extra";
import { EXCHANGE } from "@/content/pack-tools";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Teaching Spanish around the world · Loop Deck" };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <p><a href="/spanish-world">← Spanish around the world</a></p>
      <h1>🧑‍🏫 Teaching with the country packs</h1>
      <p className="lead">Each pack sits beside the Spain Spanish course: start with what to teach first, warn about the usual mix-ups, then use the scenes in pairs and the boss level as an end-of-unit check. No pupil names or recordings are needed or kept; cold call by seat number.</p>
      <h2>Exchange-class scripts</h2>
      <p>For a video call or letter swap with a partner school in Latin America. Agree the call through both schools and follow your own safeguarding policy.</p>
      <div className="mk-grid">
        {EXCHANGE.map((g) => (
          <div key={g.title} className="card">
            <h3>{g.title}</h3>
            <ul className="pack-list">
              {g.lines.map(([es, en]) => (
                <li key={es}><b lang="es">{es}</b> · {en}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <h2>Guide per pack</h2>
      {PACKS.map((p) => {
        const x = EXTRA[p.id];
        return (
          <details key={p.id} className="card">
            <summary>
              <b>{p.flag} {inName(p)}</b>
            </summary>
            <p><b>Teach first:</b> {x.teach.first}</p>
            <p><b>Usual mix-ups:</b></p>
            <ul className="pack-list">{x.teach.mixups.map((m) => <li key={m}>{m}</li>)}</ul>
            <p><b>Lesson plan (40 min):</b> 5 min accent notes and sound pairs · 10 min lesson 1 chorally · 10 min a scene in pair mode · 10 min swap drill · 5 min the culture note as an exit question.</p>
            <p><a href={`/spanish-world/${p.id}`}>Open the pack →</a> · <a href={`/spanish-world/${p.id}/card`}>Phrase card to print →</a></p>
          </details>
        );
      })}
      <p className="note">Pilots: written from well-known features and still to be checked by speakers from each country.</p>
    </section>
  );
}
