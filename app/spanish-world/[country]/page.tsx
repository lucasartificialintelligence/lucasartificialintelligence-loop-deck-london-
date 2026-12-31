/** One country pack (31 Dec). A pilot, noindex, until a speaker from that country has checked it (PACK_REVIEWED). */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PACKS, inName } from "@/content/countries";
import { isReviewed } from "@/content/pack-tools";
import { PackPage } from "@/components/CountryPack";
import "@/styles/feat-make.css";

export function generateStaticParams() {
  return PACKS.map((p) => ({ country: p.id }));
}
export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country } = await params;
  const p = PACKS.find((x) => x.id === country);
  if (!p) return {};
  return isReviewed(p.id) ? { title: `Spanish from ${inName(p)} · Loop Deck` } : { title: `Spanish from ${inName(p)} (pilot) · Loop Deck`, robots: { index: false } };
}

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const p = PACKS.find((x) => x.id === country);
  if (!p) notFound();
  return (
    <section className="mk">
      <PackPage pack={p} />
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
