/** Latin American Spanish pilot (30 Dec, the third 30 #30). Noindex until native review. */
import type { Metadata } from "next";
import LatamPilot from "@/components/LatamPilot";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Latin American Spanish (pilot) · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🌎 Latin American Spanish: a pilot</h1>
      <p className="lead">Three short lessons in Mexican Spanish, for when you&apos;re heading to Latin America. The main course stays Spain Spanish; this is a taste of the other accent.</p>
      <p className="note">Pilot, machine-drafted: every line needs a check by a native speaker from Mexico before it goes to learners. The voice is your phone&apos;s Latin American voice if it has one. The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice.</p>
      <LatamPilot />
      <p className="small">
        <a href="/dialects?c=es">Hear more accents →</a>
      </p>
    </section>
  );
}
