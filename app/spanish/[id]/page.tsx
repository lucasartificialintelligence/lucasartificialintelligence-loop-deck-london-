import { notFound } from "next/navigation";
import SpanishPlayer from "@/components/SpanishPlayer";
import { ES_ALL, ES_LESSONS, esLesson } from "@/content/spanish";
import { FOUNDATION_STEPS } from "@/content/spanish-foundation";

export function generateStaticParams() {
  return ES_ALL.map((l) => ({ id: l.id }));
}

export default async function SpanishLesson({ params }: { params: Promise<{ id: string }> }) {
  const l = esLesson((await params).id);
  if (!l) notFound();
  // The next thing to do: the next foundation step, or the next conversation.
  const step = FOUNDATION_STEPS.find((s) => s.href === `/spanish/${l.id}`);
  const after = step ? FOUNDATION_STEPS.find((s) => s.n === step.n + 1) : null;
  const i = ES_LESSONS.indexOf(l);
  const next = after ? { href: after.href, title: after.title } : i >= 0 && ES_LESSONS[i + 1] ? { href: `/spanish/${ES_LESSONS[i + 1]!.id}`, title: ES_LESSONS[i + 1]!.title } : null;
  return (
    <div lang="en">
      <p className="note">
        <a href="/spanish">← Spanish</a> · {step ? `Foundation, step ${step.n} of 8` : `Conversation ${l.module}`} · {l.minutes} min
      </p>
      <h1>{l.title}</h1>
      <p className="note">{l.goal}</p>
      <SpanishPlayer lesson={l} />
      {next && (
        <p className="note">
          Next: <a href={next.href}>{next.title} →</a>
        </p>
      )}
    </div>
  );
}
