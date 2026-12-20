import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FilmPlayer from "@/components/FilmPlayer";
import { FILMS, film } from "@/content/films";

import PracticeLinks from "@/components/PracticeLinks";
export function generateStaticParams() {
  return FILMS.map((f) => ({ id: f.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const f = film((await params).id);
  return { title: f ? `${f.title} · Loop Deck` : "Cine · Loop Deck" };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const f = film((await params).id);
  if (!f) notFound();
  return (
    <div className="cine">
      <a className="note" href={f.lang === "es" ? "/cine?c=es" : "/cine"}>
        ← {f.lang === "es" ? "All films" : "Todas las películas"}
      </a>
      <h1 lang={f.lang}>🎬 {f.title}</h1>
      <FilmPlayer f={f} />
      <PracticeLinks id={f.id} />
    </div>
  );
}
