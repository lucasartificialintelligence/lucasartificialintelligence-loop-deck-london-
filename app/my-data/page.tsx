/** What's stored on this phone (31 Dec, the fifth set). */
import type { Metadata } from "next";
import { PrivacyDash } from "@/components/More5";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "What's stored on this phone · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🔐 {en ? "What's stored on this phone" : "Lo que hay guardado en este móvil"}
      </h1>
      <p className="lead">{en ? "Everything Loop Deck keeps is on this phone, never on our servers unless you chose to share scores. See it here, and delete any part." : "Todo lo que guarda Loop Deck está en este móvil, nunca en nuestros servidores salvo que elijas compartir notas. Míralo aquí y borra lo que quieras."}</p>
      <PrivacyDash course={course} />
    </section>
  );
}
