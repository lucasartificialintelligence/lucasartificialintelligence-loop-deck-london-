/** Voice-actor recording kit (31 Dec, the fourth set). */
import type { Metadata } from "next";
import { VoiceKit } from "@/components/TeacherMore4";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Voice-actor recording kit · Loop Deck", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🎙️ {en ? "Voice-actor recording kit" : "Kit de grabación para locutores"}
      </h1>
      <p className="lead">{en ? "Everything for a recording session: the scripts, the session plan, the technical settings and consent." : "Todo para una sesión de grabación: los guiones, el plan, los ajustes técnicos y el consentimiento."}</p>
      <VoiceKit />
    </section>
  );
}
