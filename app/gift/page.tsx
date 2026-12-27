import type { Metadata } from "next";
import GiftBuy from "@/components/GiftBuy";
import GiftCard from "@/components/GiftCard";
import "@/styles/feat-gift.css";

export const metadata: Metadata = { title: "Give Loop Deck · Regala Loop Deck", description: "A year of Loop Deck Plus as a gift: a printable card with a key. No account needed." };

/** Gift a course (27 Dec). /gift: Spanish screens; ?c=es: English screens. Buying stays off until the owner switches payments on. */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const ui = course === "en" ? "es" : "en";
  const en = ui === "en";
  return (
    <div lang={ui} className="gift-page">
      <header className="lhero" style={{ ["--c" as string]: "#ef4444" }}>
        <a className="lhero-back" href={course === "es" ? "/pricing?c=es" : "/pricing"}>
          ← {en ? "Prices" : "Precios"}
        </a>
        <div className="lhero-main">
          <span className="lhero-icon" aria-hidden="true">
            🎁
          </span>
          <div>
            <h1>{en ? "Give Loop Deck" : "Regala Loop Deck"}</h1>
            <p>{en ? "A year of Plus, on a card you can print or send. They type the key on their phone and start: no account, no email." : "Un año de Plus, en una tarjeta para imprimir o enviar. Escriben la clave en su móvil y empiezan: sin cuenta, sin correo."}</p>
          </div>
        </div>
      </header>
      <div className="gift-wrap">
        <GiftCard keyText="LD-XXXX-XXXX" ui={ui} example site="lucasartificialintelligence-loop-de.vercel.app" />
        <GiftBuy ui={ui} />
      </div>
    </div>
  );
}
