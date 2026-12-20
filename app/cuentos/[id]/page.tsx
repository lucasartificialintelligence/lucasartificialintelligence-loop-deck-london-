import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StoryBook from "@/components/StoryBook";
import { BOOKS, book } from "@/content/storybooks";

export function generateStaticParams() {
  return BOOKS.map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const b = book((await params).id);
  return { title: b ? `${b.title.en} · Loop Deck` : "Storybooks · Loop Deck" };
}

/** One book. ?c=es: in Spanish for the Spanish course; otherwise in English for the English course. */
export default async function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ c?: string }> }) {
  const b = book((await params).id);
  if (!b) notFound();
  const c = (await searchParams).c === "es" ? "es" : "en";
  return (
    <div className="cuentos">
      <a className="note" href={c === "es" ? "/cuentos?c=es" : "/cuentos"}>
        ← {c === "es" ? "All storybooks" : "Todos los cuentos"}
      </a>
      <h1 lang={c}>📖 {b.title[c]}</h1>
      <StoryBook b={b} lang={c} />
    </div>
  );
}
