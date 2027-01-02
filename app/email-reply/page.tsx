/** Read an email, reply out loud (1 Jan 2027, the tenth set). /email-reply: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { EmailReply } from "@/components/Tenth";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Read an email, reply out loud · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>✉️ {en ? "Read an email, reply out loud" : "Lee un correo y contesta en voz alta"}</h1>
      <p className="lead">{en ? "Work and shop emails, heard, then answered by voice." : "Correos del trabajo y de tiendas: los oyes y contestas hablando."}</p>
      <EmailReply course={course} />
    </section>
  );
}
