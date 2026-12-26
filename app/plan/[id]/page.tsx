/** Lesson plan (26 Dec, #37). */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LESSONS, lesson } from "@/content/classroom";
import TeacherPlan from "@/components/TeacherPlan";

export function generateStaticParams() {
  return LESSONS.map((l) => ({ id: l.id }));
}
export const metadata: Metadata = { title: "Lesson plan · Loop Deck", robots: { index: false } };

export default async function PlanPage({ params }: { params: Promise<{ id: string }> }) {
  const l = lesson((await params).id);
  if (!l) notFound();
  return <TeacherPlan l={l} />;
}
