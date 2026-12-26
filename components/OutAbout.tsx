"use client";
/** Out and about (26 Dec, #30): one module page, three units, ticks from this phone. */
import { useEffect, useState } from "react";
import { OUT_MODULE, OUT_UNITS } from "@/content/outabout-module";
import { doneSteps } from "@/lib/where";

export default function OutAbout({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const k = course === "es" ? 0 : 1;
  const [done, setDone] = useState<Set<string>>(new Set());
  useEffect(() => setDone(doneSteps(OUT_UNITS.flatMap((u) => u.steps.map((s) => s.href[k])))), [k]);
  return (
    <section className="advmod outmod">
      <h1>🧭 {OUT_MODULE.title[ui]}</h1>
      <p>
        <span className="cmap-cefr">{OUT_MODULE.level}</span> {OUT_MODULE.intro[ui]}
      </p>
      <div className="out-units">
        {OUT_UNITS.map((u) => (
          <article key={u.n} className="out-unit">
            <h2>
              <span className="hub-pic" aria-hidden>
                {u.icon}
              </span>{" "}
              {ui === "en" ? "Unit" : "Unidad"} {u.n}: {u.title[ui]}
            </h2>
            <p className="muted">{u.can[ui]}</p>
            <ol className="out-steps">
              {u.steps.map((s) => {
                const ok = done.has(s.href[k]);
                return (
                  <li key={s.href[k]} className={s.final ? "out-final" : ""}>
                    <a href={s.href[k]}>
                      <span aria-hidden>{ok ? "✅" : s.icon}</span> <b>{s.name[ui]}</b>
                      {ok && <span className="sr-only"> ({ui === "en" ? "done" : "hecho"})</span>}
                      <small>{s.what[ui]}</small>
                    </a>
                  </li>
                );
              })}
            </ol>
          </article>
        ))}
      </div>
    </section>
  );
}
