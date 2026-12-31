/** Printable phrase card per country (31 Dec, language packs #28): one A4, folds to pocket size. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PACKS, inName } from "@/content/countries";
import { EXTRA } from "@/content/countries-extra";
import PrintNow from "@/components/PrintNow";
import "@/styles/feat-make.css";

export function generateStaticParams() {
  return PACKS.map((p) => ({ country: p.id }));
}
export const metadata: Metadata = { title: "Phrase card · Loop Deck", robots: { index: false } };

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const p = PACKS.find((x) => x.id === country);
  if (!p) notFound();
  const x = EXTRA[p.id];
  const groups: [string, [string, string][]][] = [
    ["Hello", p.lessons[0]!.lines.slice(0, 4)],
    ["Food", [...x.food, ...x.polite.slice(0, 1)]],
    ["Money", x.money.lines],
    ["Getting around", x.transport],
    ["Local words", p.words.slice(0, 6).map((w) => [w.word, w.means])],
  ];
  return (
    <section className="mk pack-card" lang="en">
      <div className="noprint">
        <p><a href={`/spanish-world/${p.id}`}>← {inName(p)}</a></p>
        <PrintNow label="Print or save as PDF" />
      </div>
      <h1>{p.flag} Spanish for {inName(p)}: phrase card</h1>
      <p className="small">Money: {x.money.currency}. &quot;You&quot;: {p.you.split(".")[0]}.</p>
      <div className="mk-grid">
        {groups.map(([h, lines]) => (
          <div key={h} className="card">
            <h2>{h}</h2>
            <ul className="pack-list">
              {lines.map(([es, en]) => (
                <li key={es}><b lang="es">{es}</b> · {en}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="small muted">Loop Deck pilot pack. Usage varies by region and person.</p>
    </section>
  );
}
