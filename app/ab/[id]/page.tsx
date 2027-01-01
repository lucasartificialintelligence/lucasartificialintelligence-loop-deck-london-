/** One A/B test lesson (1 Jan, the ninth set #22). The device keeps its version; starts and finishes are counted only when usage counts are on. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AbLesson } from "@/components/Ninth2";
import { AB_TESTS } from "@/content/ab-tests";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Loop Deck", robots: { index: false } };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = AB_TESTS.find((x) => x.id === id);
  if (!t) notFound();
  return (
    <section className="mk" lang={t.course === "es" ? "en" : "es"}>
      <h1>☕ {t.title}</h1>
      <AbLesson id={t.id} />
    </section>
  );
}
