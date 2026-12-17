import { notFound } from "next/navigation";
import { ALPHA_VOICE, type AlphaLang } from "@/lib/alphabet";
import { SOUNDS } from "@/lib/sounds";

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "es" }];
}

/** The sounds of the language, before the alphabet: short sessions of real words, one sound at a time. */
export default async function Sounds({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as AlphaLang;
  if (!SOUNDS[lang]) notFound();
  const ui = ALPHA_VOICE[lang].ui;
  return (
    <div lang={ui}>
      <h1>{ui === "es" ? "Los sonidos del inglés" : "The sounds of Spanish"}</h1>
      <p className="note">{ui === "es" ? "Antes de las letras, los sonidos: cómo se ponen la boca y la lengua, en palabras reales. Unos cinco minutos por sesión." : "Before the letters, the sounds: where your mouth and tongue go, in real words. About five minutes a session."}</p>
      <ul className="links">
        {SOUNDS[lang].map((g) => (
          <li key={g.n}>
            <a href={`/sounds/${lang}/${g.n}`}>
              <strong>
                {ui === "es" ? "Sesión" : "Session"} {g.n}: {g.title}
              </strong>
              <small>{g.letters.map((l) => l.ch).join(" · ")}</small>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
