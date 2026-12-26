import "@/styles/feat-alpha.css";
import { notFound } from "next/navigation";
import { ALPHABET, ALPHA_VOICE, type AlphaLang } from "@/lib/alphabet";
import AlphabetCover from "@/components/AlphabetCover";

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
      <ol className="howread">
        <li>
          <b>1</b> {ui === "es" ? "Escucha la letra" : "Hear the letter"}
        </li>
        <li>
          <b>2</b> {ui === "es" ? "Dila en voz alta" : "Say it out loud"}
        </li>
        <li>
          <b>3</b> {ui === "es" ? "Deletrea palabras de verdad" : "Spell real words"}
        </li>
      </ol>
      <ul className="bookshelf alphashelf">
        {ALPHABET[lang].map((g) => (
          <li key={g.n}>
            <a className={`bookcard lv-${["beginner", "intermediate", "advanced"][(g.n - 1) % 3]}`} href={`/alphabet/${lang}/${g.n}`}>
              <span className="bookcard-cover">
                <AlphabetCover letters={g.letters.map((l) => l.ch)} n={g.n} id={`${lang}${g.n}`} />
                <span className="bookcard-badge">
                  {ui === "es" ? "Sesión" : "Session"} {g.n}
                </span>
              </span>
              <span className="bookcard-body">
                <strong>{g.title}</strong>
                <span className="bookcard-sub" lang={lang}>
                  {g.words.length
                    ? `${ui === "es" ? "Deletrea" : "Spell"}: ${g.words
                        .slice(0, 3)
                        .map((w) => w.word)
                        .join(" · ")}`
                    : g.letters.map((l) => l.ch).join(" · ")}
                </span>
                <span className="bookcard-meta">
                  🔤 {g.letters.length} {ui === "es" ? "letras" : "letters"} · 🎤 ~5 min
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
