import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SpanishPlayer from "@/components/SpanishPlayer";
import { ES_ALL, ES_LESSONS, esLesson } from "@/content/spanish";
import { FOUNDATION_STEPS } from "@/content/spanish-foundation";
import { ES_SPEECH } from "@/content/spanish-conversations";
import { ES_TIPS } from "@/content/spanish-tips";
import TipCard from "@/components/TipCard";

export function generateStaticParams() {
  return ES_ALL.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const l = esLesson((await params).id);
  return l ? { title: `${l.title} · Loop Deck Spanish`, description: l.goal } : {};
}

export default async function SpanishLesson({ params }: { params: Promise<{ id: string }> }) {
  const l = esLesson((await params).id);
  if (!l) notFound();
  // The next thing to do: the next foundation step, or the next conversation.
  const step = FOUNDATION_STEPS.find((s) => s.href === `/spanish/${l.id}`);
  const after = step ? FOUNDATION_STEPS.find((s) => s.n === step.n + 1) : null;
  const i = ES_LESSONS.indexOf(l);
  // After the foundation's last step, the bridge to real speech; after the bridge, the first scene.
  const tip = ES_TIPS.includes(l);
  const tipNext = tip ? ES_TIPS[ES_TIPS.indexOf(l) + 1] : undefined;
  const next = tip
    ? tipNext
      ? { href: `/spanish/${tipNext.id}`, title: tipNext.title }
      : { href: "/spanish#foundation", title: "Back to the foundation" }
    : after
    ? { href: after.href, title: after.title }
    : step
      ? { href: `/spanish/${ES_SPEECH.id}`, title: ES_SPEECH.title }
      : l.id === ES_SPEECH.id
        ? { href: `/spanish/${ES_LESSONS[0]!.id}`, title: ES_LESSONS[0]!.title }
        : i >= 0 && ES_LESSONS[i + 1]
          ? { href: `/spanish/${ES_LESSONS[i + 1]!.id}`, title: ES_LESSONS[i + 1]!.title }
          : null;
  const where = tip ? "Hints & tips for beginners" : step ? `Foundation, step ${step.n} of 8` : l.id === ES_SPEECH.id ? "The bridge: real speech" : `Conversation ${i + 1} of ${ES_LESSONS.length}`;
  return (
    <div lang="en">
      <p className="note">
        <a href="/spanish">← Spanish</a> · {where} · ~{l.minutes} min
      </p>
      <h1>{l.title}</h1>
      <p className="note">{l.goal}</p>
      {l.trains && <p className="note">Trains: {l.trains}</p>}
      {l.card && <TipCard card={l.card} />}
      {l.card2 && <TipCard card={l.card2} />}
      <SpanishPlayer lesson={l} />
      {next && (
        <p className="note">
          Next: <a href={next.href}>{next.title} →</a>
        </p>
      )}
    </div>
  );
}
