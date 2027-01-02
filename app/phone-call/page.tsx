/** Phone-call simulator (1 Jan 2027, the tenth set #3): a call that breaks up part-way, then a voicemail to leave. */
import type { Metadata } from "next";
import { BranchTalk } from "@/components/Eighth";
import { Lines } from "@/components/Tenth";
import { PHONE_CALLS, VOICEMAIL } from "@/content/tenth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Phone-call practice · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>📞 {en ? "Phone-call practice" : "Practica las llamadas"}</h1>
      <p className="lead">{en ? "No faces, a line that breaks up and someone waiting for your answer. Then leave a voicemail." : "Sin caras, una línea que se corta y alguien esperando tu respuesta. Después, deja un mensaje de voz."}</p>
      <BranchTalk course={course} branches={PHONE_CALLS[course]} />
      <h2>{en ? "Leave a voicemail" : "Deja un mensaje de voz"}</h2>
      <Lines course={course} lines={VOICEMAIL[course]} />
    </section>
  );
}
