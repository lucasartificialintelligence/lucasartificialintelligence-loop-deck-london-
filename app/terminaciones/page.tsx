import type { Metadata } from "next";
import WordSwitch from "@/components/WordSwitch";

export const metadata: Metadata = { title: "Word switch · Cambia la palabra · Loop Deck" };

/** /terminaciones: English course (Spanish → English); ?c=es: Spanish course (English → Spanish). */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const c = (await searchParams).c === "es" ? "es" : "en";
  return <WordSwitch key={c} c={c} />;
}
