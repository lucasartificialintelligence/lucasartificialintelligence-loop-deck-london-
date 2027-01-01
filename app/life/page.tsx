/** Life packs (1 Jan): real places and situations, every card ending in speech. ?c=es for the Spanish course. */
import type { Metadata } from "next";
import { LIFE_PACKS } from "@/content/life-packs";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Life packs · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  const packs = LIFE_PACKS.filter((p) => p.course === course);
  return (
    <section className="mk-index" lang={en ? "en" : "es"}>
      <h1>🧳 {en ? "Life packs" : "Paquetes de vida real"}</h1>
      <p className="lead">{en ? "Real places and situations. Every card ends with you saying it out loud." : "Sitios y situaciones reales. Cada tarjeta termina contigo diciéndolo en voz alta."}</p>
      <div className="mk-grid">
        {packs.map((p) => (
          <a key={p.id} className="mk-card card" href={`/life/${p.id}`}>
            <span className="rl-icon" aria-hidden="true">{p.flag}</span>
            <strong>{p.title}</strong>
          </a>
        ))}
        {en && (
          <a className="mk-card card" href="/medellin">
            <span className="rl-icon" aria-hidden="true">🇨🇴</span>
            <strong>Medellín Life Pack</strong>
          </a>
        )}
      </div>
    </section>
  );
}
