import type { Metadata } from "next";
import PrepTimer from "@/components/PrepTimer";

export const metadata: Metadata = { title: "Prep countdown · Loop Deck", robots: { index: false } };

/** /tutor/prep: a projector countdown with the teacher's own notes. ?c=es (Spanish course): in English. */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  return <PrepTimer ui={(await searchParams).c === "es" ? "en" : "es"} />;
}
