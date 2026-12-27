import type { Metadata } from "next";
import PhraseIndex from "@/components/PhraseIndex";
export const metadata: Metadata = { title: "Frases en inglés: cómo se dice en inglés · Loop Deck", description: "Frases del día a día en inglés de Londres, con audio y una lección gratis para practicar decirlas en voz alta." };
export default function Page() {
  return <PhraseIndex course="en" />;
}
