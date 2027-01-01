/** One life pack (1 Jan, the seventh set #11–17). A pilot, noindex. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LIFE_PACKS } from "@/content/life-packs";
import LifePackView from "@/components/LifePack";
import "@/styles/feat-make.css";

export function generateStaticParams() {
  return LIFE_PACKS.map((p) => ({ id: p.id }));
}
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = LIFE_PACKS.find((x) => x.id === id);
  return p ? { title: `${p.title} (pilot) · Loop Deck`, robots: { index: false } } : {};
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = LIFE_PACKS.find((x) => x.id === id);
  if (!p) notFound();
  const en = p.course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <p>
        <a href={en ? "/life?c=es" : "/life"}>← {en ? "Life packs" : "Paquetes de vida real"}</a>
      </p>
      <h1>
        {p.flag} {p.title}
      </h1>
      <p className="lead">{p.intro}</p>
      <p className="note">{p.note}</p>
      <LifePackView pack={p} />
      <p className="note">{en ? "The 🎙️ listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El 🎙️ solo escucha cuando lo tocas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
