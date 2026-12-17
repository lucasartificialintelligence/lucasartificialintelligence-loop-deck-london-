import { notFound } from "next/navigation";
import { ALPHABET, ALPHA_VOICE, type AlphaLang } from "@/lib/alphabet";

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "es" }];
}

/** The alphabet's sessions, one short session each. */
export default async function Alphabet({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as AlphaLang;
  if (!ALPHABET[lang]) notFound();
  const ui = ALPHA_VOICE[lang].ui;
  return (
    <div lang={ui}>
      <h1>{ui === "es" ? "El alfabeto en inglés" : "The Spanish alphabet"}</h1>
      <p className="note">{ui === "es" ? "Una letra cada vez, despacio: la escuchas, la dices, y la vuelves a oír. Unos cinco minutos por sesión." : "One letter at a time, slowly: hear it, say it, hear it again. About five minutes a session."}</p>
      <p className="card alpha-which">
        {lang === "es" ? (
          <>
            🇪🇸 <strong>This is the Spanish alphabet</strong>, for English speakers learning Spanish. Each letter is said the Spanish way (A is &quot;ah&quot;, not
            &quot;ay&quot;), and the phone listens for Spanish. Learning English instead? <a href="/alphabet/en">The English alphabet →</a>
          </>
        ) : (
          <>
            🇬🇧 <strong>Este es el alfabeto inglés</strong>, para hispanohablantes. Cada letra se dice a la inglesa, como en Londres (la A es «ei»), y el móvil escucha en
            inglés. ¿Aprendes español? <a href="/alphabet/es">El alfabeto español →</a>
          </>
        )}
      </p>
      <ul className="links">
        {ALPHABET[lang].map((g) => (
          <li key={g.n}>
            <a href={`/alphabet/${lang}/${g.n}`}>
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
