/** Life packs (1 Jan): real places and situations, every card ending in speech. ?c=es for the Spanish course. */
import type { Metadata } from "next";
import { LIFE_PACKS } from "@/content/life-packs";
import { RELEASES } from "@/content/releases";
import { released } from "@/lib/thirteenth";
import "@/styles/feat-make.css";

export const revalidate = 3600;
export const metadata: Metadata = { title: "Life packs · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  // 2 Jan 2027 (#27): a pack with a release date in content/releases.ts shows from that day.
  const today = new Date().toISOString().slice(0, 10);
  const packs = LIFE_PACKS.filter((p) => p.course === course && released(RELEASES, p.id, today));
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
