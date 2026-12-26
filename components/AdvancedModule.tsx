"use client";
import "@/styles/feat-advmod.css";
/**
 * The Advanced speaking module (21 Dec): one page for the eleven C1–C2 labs, in three units. Ticks come from the labs'
 * own record on this phone (lib/lab-progress): nothing new is stored and nothing is sent.
 */
import { useEffect, useState } from "react";
import { MODULE, UNITS } from "@/content/advanced-module";
import { labKey, readLabs, type LabRecord } from "@/lib/lab-progress";

export default function AdvancedModule({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const q = course === "es" ? "?c=es" : "";
  const [rec, setRec] = useState<LabRecord>({});
  useEffect(() => setRec(readLabs()), []);
  const done = (href: string) => !!rec[labKey(`${href}${q}`)];
  const all = UNITS.flatMap((u) => u.steps);
  const nDone = all.filter((s) => done(s.href)).length;
  const next = all.find((s) => !done(s.href)) ?? all[0]!;
  const T = {
    en: { units: "3 units · 11 skills · about 10 minutes each", start: "▶ Start the module", cont: "▶ Carry on", done: (a: number, b: number) => `${a} of ${b} done`, can: "By the end you can", final: "Final challenge", plus: "Part of Plus when it goes on sale. Open to everyone while nothing is on sale.", step: "Skill" },
    es: { units: "3 unidades · 11 habilidades · unos 10 minutos cada una", start: "▶ Empezar el módulo", cont: "▶ Seguir", done: (a: number, b: number) => `${a} de ${b} hechas`, can: "Al terminar sabrás", final: "Reto final", plus: "Forma parte de Plus cuando salga a la venta. Abierto a todos mientras no se venda nada.", step: "Habilidad" },
  }[ui];
  return (
    <div className="advmod">
      <section className="advmod-hero">
        <p className="advmod-level">🎓 {MODULE.level}</p>
        <h1>{MODULE.title[ui]}</h1>
        <p>{MODULE.intro[ui]}</p>
        <p className="advmod-meta">
          {T.units} · <b>{T.done(nDone, all.length)}</b>
        </p>
        <div className="advmod-bar" aria-hidden="true">
          <i style={{ width: `${(nDone / all.length) * 100}%` }} />
        </div>
        <a className="btn" href={`${next.href}${q}`}>
          {nDone ? `${T.cont}: ${next.name[ui]}` : T.start}
        </a>
        <p className="note">{T.plus}</p>
      </section>

      <div className="advmod-units">
        {UNITS.map((u) => {
          const d = u.steps.filter((s) => done(s.href)).length;
          return (
            <section key={u.id} id={u.id} className="advmod-unit">
              <header>
                <span className="advmod-icon" aria-hidden="true">
                  {u.icon}
                </span>
                <div>
                  <small>
                    {ui === "en" ? "Unit" : "Unidad"} {u.n} · {T.done(d, u.steps.length)}
                  </small>
                  <h2>{u.title[ui]}</h2>
                </div>
              </header>
              <p className="advmod-why">{u.why[ui]}</p>
              <p className="advmod-can">
                <b>{T.can}:</b> {u.can[ui]}
              </p>
              <ol className="advmod-steps">
                {u.steps.map((s, k) => (
                  <li key={s.href} className={`${done(s.href) ? "done" : ""}${s.final ? " final" : ""}`}>
                    <a href={`${s.href}${q}`}>
                      <span className="advmod-num">{done(s.href) ? "✓" : s.final ? "🏁" : k + 1}</span>
                      <span>
                        <b>
                          {s.icon} {s.name[ui]}
                        </b>
                        <small>{s.what[ui]}</small>
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
