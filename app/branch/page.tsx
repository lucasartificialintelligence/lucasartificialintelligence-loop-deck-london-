/** Branching conversations (30 Dec, second 30 #1): you choose what to say, and the conversation goes your way. */
import type { Metadata } from "next";
import { BRANCHES } from "@/content/more-2";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Choose-your-path conversations · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  const q = course === "es" ? "?c=es" : "";
  return (
    <section className="mk-index">
      <h1>🔀 {en ? "Choose-your-path conversations" : "Conversaciones con caminos"}</h1>
      <p className="lead">{en ? "At each turn you pick what you want to say, then say it. Different choices, different conversations: play each one twice." : "En cada turno eliges qué quieres decir y lo dices. Otras decisiones, otra conversación: juega cada una dos veces."}</p>
      <div className="mk-grid">
        {BRANCHES[course].map((b) => (
          <a key={b.id} className="mk-card card" href={`/branch/${b.id}${q}`}>
            <span className="rl-icon" aria-hidden="true">
              {b.icon}
            </span>
            <strong>{b.title[en ? "en" : "es"]}</strong>
            <span className="muted small">
              {b.level} · {b.nodes.filter((n) => n.options && n.options.length > 1).length} {en ? "choices" : "decisiones"}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
