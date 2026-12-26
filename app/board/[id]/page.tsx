/** Board mode (26 Dec, #35, #40): a Classroom lesson full screen on the whiteboard. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LESSONS, lesson } from "@/content/classroom";
import BoardMode from "@/components/BoardMode";

export function generateStaticParams() {
  return LESSONS.map((l) => ({ id: l.id }));
}
export const metadata: Metadata = { title: "Board mode · Loop Deck", robots: { index: false } };

export default async function BoardPage({ params }: { params: Promise<{ id: string }> }) {
  const l = lesson((await params).id);
  if (!l) notFound();
  return <BoardMode l={l} />;
}
