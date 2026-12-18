import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PairTrainer from "@/components/PairTrainer";
import { ALPHA_VOICE, type AlphaLang } from "@/lib/alphabet";

export const metadata: Metadata = { title: "Ear trainer · Entrena el oído · Loop Deck" };

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "es" }];
}

/** The ear trainer (18 Dec): pairs of words one sound apart, spelling hidden until you've chosen. */
export default async function Pairs({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as AlphaLang;
  if (lang !== "en" && lang !== "es") notFound();
  const ui = ALPHA_VOICE[lang].ui;
  return (
    <div lang={ui}>
      <header className="lhero" style={{ ["--c" as string]: "#0ea5e9" }}>
        <a className="lhero-back" href={`/sounds/${lang}`}>
          ← {ui === "es" ? "Los sonidos" : "The sounds"}
        </a>
        <div className="lhero-main">
          <span className="lhero-icon" aria-hidden="true">
            👂
          </span>
          <div>
            <h1>{ui === "es" ? "Entrena el oído" : "Ear trainer"}</h1>
            <p>
              {ui === "es"
                ? "Dos palabras que solo se diferencian en un sonido: ship y sheep, think y sink. El móvil dice una; tú eliges cuál por lo que significa. La escritura sale después."
                : "Two words one sound apart: pero and perro, papa and papá. The phone says one; you pick it by what it means. The spelling only shows afterwards."}
            </p>
          </div>
        </div>
      </header>
      <PairTrainer lang={lang} />
    </div>
  );
}
