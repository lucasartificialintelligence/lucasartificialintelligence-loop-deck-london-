"use client";
/** One idea, six countries (31 Dec): each said in that country's voice when the device has one. */
import { PACKS, SIX_WAYS } from "@/content/countries";
import { useCountrySay } from "@/components/CountryPack";
import type { Country } from "@/lib/audio";

function Cell({ t, c }: { t: string; c: Country }) {
  const say = useCountrySay(c);
  const spoken = t.replace(/\s*\(.*?\)\s*/g, " ").split(" / ")[0]!.trim();
  return (
    <td lang="es">
      {t}{" "}
      <button className="linklike small" aria-label={`Hear: ${spoken}`} onClick={() => void say(spoken)}>
        🔊
      </button>
    </td>
  );
}

export default function SixWays() {
  return (
    <div className="six-scroll" tabIndex={0} role="region" aria-label="One idea, six countries">
      <table className="log six-ways">
        <thead>
          <tr>
            <th />
            <th>🇪🇸 Spain</th>
            {PACKS.map((p) => (
              <th key={p.id}>
                {p.flag} {p.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {SIX_WAYS.map((r) => (
            <tr key={r.en}>
              <th>{r.en}</th>
              <td lang="es" className="muted">
                {r.spain}
              </td>
              {PACKS.map((p) => (
                <Cell key={p.id} t={r.by[p.id]} c={p.id} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
