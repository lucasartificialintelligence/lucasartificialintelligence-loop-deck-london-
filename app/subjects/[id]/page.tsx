/** One school subject, KS3 and KS4, in both languages (1 Jan 2027). */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SubjectView } from "@/components/Subjects";
import { SUBJECTS, subject } from "@/content/subjects";
import "@/styles/feat-make.css";

export const generateStaticParams = () => SUBJECTS.map((s) => ({ id: s.id }));
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const s = subject((await params).id);
  return { title: s ? `${s.title[1]} · ${s.title[0]} · Loop Deck` : "Loop Deck" };
}

export default async function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ c?: string }> }) {
  const { id } = await params;
  const s = subject(id);
  if (!s) notFound();
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <p className="small">
        <a href={`/subjects${en ? "?c=es" : ""}`}>← {en ? "All subjects" : "Todas las asignaturas"}</a>
      </p>
      <h1>
        {s.icon} {en ? `${s.title[1]} in Spanish` : `${s.title[0]} en inglés`}
      </h1>
      <SubjectView course={course} id={s.id} />
    </section>
  );
}
