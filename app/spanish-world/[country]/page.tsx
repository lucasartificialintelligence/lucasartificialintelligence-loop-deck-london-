/** One country pack (31 Dec). A pilot: noindex until a speaker from that country has checked it. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PACKS, inName } from "@/content/countries";
import { CountryPack } from "@/components/CountryPack";
import "@/styles/feat-make.css";

export function generateStaticParams() {
  return PACKS.map((p) => ({ country: p.id }));
}
export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country } = await params;
  const p = PACKS.find((x) => x.id === country);
  return p ? { title: `Spanish from ${inName(p)} (pilot) · Loop Deck`, robots: { index: false } } : {};
}

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const p = PACKS.find((x) => x.id === country);
  if (!p) notFound();
  return (
    <section className="mk" lang="en">
      <p>
        <a href="/spanish-world">← Spanish around the world</a>
      </p>
      <h1>
        {p.flag} Spanish from {inName(p)}
      </h1>
      <p className="lead">{p.intro}</p>
      <p className="note">Pilot: written from well-known features of Spanish in {inName(p)} and still to be checked by a speaker from there. People and regions vary; these are common patterns, not rules. Your main course stays Spain Spanish, and every Loop Deck check accepts any accent. The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice.</p>
      <CountryPack pack={p} />
      <p className="row">
        {PACKS.filter((x) => x.id !== p.id).map((x) => (
          <a key={x.id} className="rp-chip small" href={`/spanish-world/${x.id}`}>
            {x.flag} {x.name}
          </a>
        ))}
      </p>
    </section>
  );
}
