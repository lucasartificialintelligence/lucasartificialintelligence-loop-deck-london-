/** Stage workbooks (31 Dec, #18): print or save as PDF. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COURSE_MAP } from "@/content/course-map";
import { Workbook } from "@/components/TeacherMore4";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Workbook · Loop Deck" };

export default async function Page({ params, searchParams }: { params: Promise<{ stage: string }>; searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const { stage } = await params;
  if (!COURSE_MAP[course].some((s) => s.id === stage)) notFound();
  const en = course === "es";
  return (
    <section className="mk">
      <h1 className="noprint">📗 {en ? "Workbooks to print" : "Cuadernos para imprimir"}</h1>
      <Workbook course={course} stage={stage} />
    </section>
  );
}
