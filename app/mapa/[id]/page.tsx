import "@/styles/feat-hmap.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
/**
 * A hack on one page (the owner, 17 Dec): an original mind-map layout in Loop Deck's own style. The hack in the middle,
 * six branches around it: phrases, how it works, say it right, Ojo, a mini dialogue from its scene, and a quick check.
 * Printable, or saved as a PDF from the print dialog.
 */
import { EN_TIPS } from "@/content/english-tips";
import { ES_TIPS } from "@/content/spanish-tips";
import { hackMap } from "@/lib/hackmap";
import PrintButton from "@/components/PrintButton";

export function generateStaticParams() {
  return [...EN_TIPS, ...ES_TIPS].map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const m = hackMap((await params).id);
  return m ? { title: `${m.ui === "es" ? "Mapa" : "Map"}: ${m.title} · Loop Deck`, description: m.goal } : {};
}

export default async function Mapa({ params }: { params: Promise<{ id: string }> }) {
  const m = hackMap((await params).id);
  if (!m) notFound();
  const es = m.ui === "es";
  const L = es
    ? { hack: "Truco", phrases: "Frases clave", how: "Cómo funciona", sound: "Dilo bien", ojo: "Ojo", dialogue: "Mini diálogo", check: "Comprueba", show: "Ver respuesta", print: "🖨️ Imprimir o guardar en PDF", back: "← Volver al truco", scene: "🎬 Practícalo en la escena", none: "Escúchalo en el truco y repítelo en voz alta." }
    : { hack: "Hack", phrases: "Key phrases", how: "How it works", sound: "Say it right", ojo: "Ojo", dialogue: "Mini dialogue", check: "Quick check", show: "Show answer", print: "🖨️ Print or save as PDF", back: "← Back to the hack", scene: "🎬 Practise it in the scene", none: "Hear it in the hack and say it out loud." };
  return (
    <div className="hmap" lang={m.ui} style={{ ["--c" as string]: m.color }}>
      <p className="hmap-tools noprint">
        <a className="btn ghost" href={m.lessonHref}>
          {L.back}
        </a>
        <PrintButton label={L.print} />
      </p>
      <div className="hmap-sheet">
        <header className="hmap-top">
          <span>
            {L.hack} {m.n} · {m.chapter}
          </span>
          <span>Loop Deck</span>
        </header>
        <div className="hmap-grid">
          <section className="hmap-node n1">
            <h2>
              <i>1</i> {L.phrases}
            </h2>
            <ul>
              {m.phrases.map((p) => (
                <li key={p.say}>
                  <b lang={m.course}>{p.say}</b> <span>= {p.means}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="hmap-node n2">
            <h2>
              <i>2</i> {L.how}
            </h2>
            <ul>
              {m.how.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </section>
          <div className="hmap-hub">
            <span className="hmap-icon" aria-hidden="true">
              {m.icon}
            </span>
            <h1>{m.title}</h1>
            <p>{m.goal}</p>
          </div>
          <section className="hmap-node n3">
            <h2>
              <i>3</i> {L.sound}
            </h2>
            {m.sounds.length ? (
              <ul>
                {m.sounds.map((s) => (
                  <li key={s.tip}>
                    {s.say && <b lang={m.course}>{s.say}: </b>}
                    {s.tip}
                  </li>
                ))}
              </ul>
            ) : (
              <p>{L.none}</p>
            )}
          </section>
          <section className="hmap-node n4 ojo">
            <h2>
              <i>4</i> ⚠️ {L.ojo}
            </h2>
            {m.ojo.length === 0 && <p>{es ? "Sin trampa clásica: dilo tal cual." : "No classic trap here: just say it."}</p>}
            <ul>
              {m.ojo.map((o) => (
                <li key={o.fix}>
                  {o.said && <s lang={m.course}>✗ «{o.said}»</s>}
                  <span>✓ {o.fix}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="hmap-node n5">
            <h2>
              <i>5</i> {L.dialogue}
            </h2>
            <ul className="hmap-dialogue">
              {m.dialogue.map((d, i) => (
                <li key={i} className={d.means ? "them" : "me"}>
                  <small>{d.who}</small>
                  <b lang={m.course}>{d.line}</b>
                  {d.means && <span>{d.means}</span>}
                </li>
              ))}
            </ul>
          </section>
          <section className="hmap-node n6">
            <h2>
              <i>6</i> {L.check}
            </h2>
            <ol>
              {m.check.map((c) => (
                <li key={c.cue}>
                  <span>{c.cue}</span>
                  <details>
                    <summary>{L.show}</summary>
                    <b lang={m.course}>{c.answer}</b>
                  </details>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
      {m.scene && (
        <p className="hmap-tools noprint">
          <a className="btn" href={`/roleplay/${m.scene}`}>
            {L.scene}
          </a>
        </p>
      )}
    </div>
  );
}
