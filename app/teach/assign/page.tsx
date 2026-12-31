/** Assignment links for Google Classroom and Teams (31 Dec, the sixth set #16). */
import type { Metadata } from "next";
import { AssignMaker } from "@/components/TeacherMore6";
import { courseLessons } from "@/lib/course-lines";
import { PACKS } from "@/content/countries";
import { WORK } from "@/content/more-3";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Set an activity · Loop Deck" };

export default function Page() {
  const options = [
    ...courseLessons("es").map((l) => ({ href: l.href, label: `Spanish · ${l.label.en}` })),
    ...PACKS.map((p) => ({ href: `/spanish-world/${p.id}`, label: `Spanish · ${p.name} pack` })),
    { href: "/verbs?c=es", label: "Spanish · Verb trainer" },
    { href: "/dictation?c=es", label: "Spanish · Dictation" },
    { href: "/daily?c=es", label: "Spanish · Five minutes' listening" },
    ...courseLessons("en").map((l) => ({ href: l.href, label: `Inglés · ${l.label.es}` })),
    ...WORK.en.map((w) => ({ href: `/work/${w.id}`, label: `Inglés · ${w.title}` })),
  ];
  return (
    <section className="mk" lang="en">
      <h1>📌 Set an activity · Poner una tarea</h1>
      <p className="lead">Pick an activity, add instructions and a date, and share it to Google Classroom or Teams: pupils land on your instructions with one Start button.</p>
      <AssignMaker options={options} />
    </section>
  );
}
