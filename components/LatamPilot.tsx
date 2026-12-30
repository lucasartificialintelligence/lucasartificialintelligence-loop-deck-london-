"use client";
import { useEffect, useRef } from "react";
import { speak } from "@/lib/audio";
import { SayCheck } from "@/components/MakePlay";
import { LATAM_DIFF, LATAM_LESSONS } from "@/content/latam";

function Line({ es, en }: { es: string; en: string }) {
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);
  const say = (rate: number) => {
    ctl.current?.abort();
    ctl.current = new AbortController();
    void speak(es, { lang: "es", voice: "a", sex: "f", flavour: "neutral", rate, signal: ctl.current.signal }).catch(() => {});
  };
  return (
    <li className="card">
      <p>
        <b lang="es-MX">{es}</b> <span className="muted small">· {en}</span>
      </p>
      <p className="row">
        <button className="btn ghost small" onClick={() => say(0.9)}>
          🔊 Hear it
        </button>
        <button className="btn ghost small" onClick={() => say(0.7)}>
          🐢 Slower
        </button>
      </p>
      <SayCheck target={es} lang="es" ui="en" />
    </li>
  );
}

export default function LatamPilot() {
  return (
    <>
      {LATAM_LESSONS.map((l) => (
        <section key={l.title} className="mk-topic">
          <h2>{l.title}</h2>
          <ul className="mine-list">
            {l.lines.map(([es, en]) => (
              <Line key={es} es={es} en={en} />
            ))}
          </ul>
        </section>
      ))}
      <section className="card">
        <h2>What changes from Spain Spanish</h2>
        <table className="log">
          <tbody>
            {LATAM_DIFF.map((d) => (
              <tr key={d.spain}>
                <td>🇪🇸 {d.spain}</td>
                <td>🌎 {d.latam}</td>
                <td className="muted">{d.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
