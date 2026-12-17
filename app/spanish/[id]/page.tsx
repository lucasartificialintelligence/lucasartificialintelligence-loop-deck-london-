import { notFound } from "next/navigation";
import SpanishPlayer from "@/components/SpanishPlayer";
import { ES_LESSONS, esLesson } from "@/content/spanish";

export function generateStaticParams() {
  return ES_LESSONS.map((l) => ({ id: l.id }));
}

export default async function SpanishLesson({ params }: { params: Promise<{ id: string }> }) {
  const l = esLesson((await params).id);
  if (!l) notFound();
  const i = ES_LESSONS.indexOf(l);
  const next = ES_LESSONS[i + 1];
  return (
    <div lang="en">
      <p className="note">
        <a href="/spanish">← Spanish lessons</a> · Lesson {l.module} · {l.minutes} min
      </p>
      <h1>{l.title}</h1>
      <p className="note">{l.goal}</p>
      <SpanishPlayer lesson={l} />
      {next && (
        <p className="note">
          Next: <a href={`/spanish/${next.id}`}>{next.title} →</a>
        </p>
      )}
    </div>
  );
}
