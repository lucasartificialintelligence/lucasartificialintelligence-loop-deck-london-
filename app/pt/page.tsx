/** Pilot: London English for Portuguese speakers (30 Dec, #28). Noindex until a native speaker has reviewed it. */
import type { Metadata } from "next";
import PtPilot from "@/components/PtPilot";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Inglês de Londres · piloto · Loop Deck", robots: { index: false } };

export default function PtPage() {
  return (
    <section className="mk" lang="pt-BR">
      <h1>🇬🇧 Inglês de Londres, falando desde o primeiro dia</h1>
      <p className="lead">Um piloto para quem fala português: três lições curtas. Ouça a frase, diga em voz alta e veja a estimativa do celular. Sem escrever, sem lição de casa.</p>
      <p className="note">Piloto em teste (português do Brasil). O botão 🎙️ só escuta quando você toca nele; o Loop Deck não guarda gravações da sua voz.</p>
      <PtPilot />
    </section>
  );
}
