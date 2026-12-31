/** Audience pages (31 Dec, #30): adults, teachers, schools, workplaces. The homepage is unchanged. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AUDIENCES } from "@/content/more-4";
import "@/styles/feat-make.css";

export function generateStaticParams() {
  return AUDIENCES.map((a) => ({ id: a.id }));
}
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const a = AUDIENCES.find((x) => x.id === id);
  return a ? { title: `${a.title.en} · Loop Deck`, description: a.lead.en } : {};
}

export default async function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ c?: string }> }) {
  const { id } = await params;
  const a = AUDIENCES.find((x) => x.id === id);
  if (!a) notFound();
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  const ui = en ? "en" : "es";
  const q = en ? "?c=es" : "";
  return (
    <section className="mk audience">
      <p className="mk-huge" aria-hidden="true">
        {a.icon}
      </p>
      <h1>{a.title[ui]}</h1>
      <p className="lead">{a.lead[ui]}</p>
      <ul className="aud-points">
        {a.points.map((p) => (
          <li key={p.en}>✓ {p[ui]}</li>
        ))}
      </ul>
      <p className="row">
        {a.links.map((l, k) => (
          <a key={l.href} className={`btn ${k ? "ghost" : ""}`} href={`${l.href}${q}`}>
            {l.label[ui]}
          </a>
        ))}
      </p>
      <p className="row small">
        {AUDIENCES.filter((x) => x.id !== a.id).map((x) => (
          <a key={x.id} href={`/for/${x.id}${q}`}>
            {x.icon} {x.title[ui]}
          </a>
        ))}
      </p>
    </section>
  );
}
