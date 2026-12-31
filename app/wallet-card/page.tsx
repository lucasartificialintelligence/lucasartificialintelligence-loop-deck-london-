/** Wallet card (31 Dec, the fifth set). */
import type { Metadata } from "next";
import { WalletCard } from "@/components/More5";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Wallet card · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        💳 {en ? "Wallet card" : "Tarjeta para la cartera"}
      </h1>
      <p className="lead">{en ? "A small card to show people what you need: allergies, diet, health needs. In both languages. Nothing is saved." : "Una tarjetita para enseñar lo que necesitas: alergias, dieta, necesidades de salud. En los dos idiomas. No se guarda nada."}</p>
      <WalletCard course={course} />
    </section>
  );
}
