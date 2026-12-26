/** Search (26 Dec, #31): /search for the English course, /search?c=es for Spanish. */
import type { Metadata } from "next";
import SiteSearch from "@/components/SiteSearch";

export const metadata: Metadata = { title: "Search · Loop Deck" };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ c?: string; q?: string }> }) {
  const sp = await searchParams;
  return <SiteSearch course={sp.c === "es" ? "es" : "en"} initial={sp.q ?? ""} />;
}
