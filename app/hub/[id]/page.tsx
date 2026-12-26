/** A hub (26 Dec, #28): /hub/learn, /hub/speak… on the English course; add ?c=es for the Spanish course. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HUBS, HUB_ORDER, type HubId } from "@/content/hubs";

export function generateStaticParams() {
  return HUB_ORDER.map((id) => ({ id }));
}
export const metadata: Metadata = { title: "Loop Deck" };

export default async function HubPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ c?: string }> }) {
  const { id } = await params;
  const es = (await searchParams).c === "es";
  const ui = es ? "en" : "es";
  const h = HUBS[id as HubId];
  if (!h) notFound();
  const q = es ? "?c=es" : "";
  const items = h.items.filter((x) => x.href[es ? 0 : 1]);
  return (
    <section className="hubpage" lang={ui}>
      <nav className="hub-tabs" aria-label={ui === "en" ? "Hubs" : "Secciones"}>
        {HUB_ORDER.map((k) => (
          <a key={k} href={`/hub/${k}${q}`} aria-current={k === id ? "page" : undefined}>
            {HUBS[k].icon} {HUBS[k].title[ui]}
          </a>
        ))}
      </nav>
      <h1>
        {h.icon} {h.title[ui]}
      </h1>
      <p>{h.lead[ui]}</p>
      <div className="hub-grid">
        {items.map((x) => (
          <a key={x.href.join()} className="hub-card" href={x.href[es ? 0 : 1]!}>
            <span className="hub-pic" aria-hidden>
              {x.icon}
            </span>
            <b>{x.title[ui]}</b>
            <small>{x.line[ui]}</small>
          </a>
        ))}
      </div>
    </section>
  );
}
