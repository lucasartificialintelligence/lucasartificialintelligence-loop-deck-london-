"use client";
import { PILOTS, pilotEnglish } from "@/content/pilots";
import { Line } from "@/components/PtPilot";

export default function PilotPage({ code }: { code: "zh" | "pl" | "ar" }) {
  const p = PILOTS.find((x) => x.code === code)!;
  return (
    <section className="mk" lang={p.lang} dir={p.dir}>
      <h1>
        {p.flag} {p.title}
      </h1>
      <p className="lead">{p.lead}</p>
      <p className="note">{p.note}</p>
      <div className="pt">
        {p.lessons.map((l, i) => (
          <section key={l.title} className="mk-topic">
            <h2>{l.title}</h2>
            <ul className="mine-list">
              {l.lines.map((line, k) => (
                <Line key={line} en={pilotEnglish(p, i, k)} pt={line} ui={p.ui} />
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="note" lang="en" dir="ltr">
        Pilot, machine-drafted: every line needs a native speaker&apos;s check before it goes to learners.
      </p>
    </section>
  );
}
