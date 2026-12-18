import { notFound } from "next/navigation";
import AlphabetPlayer from "@/components/AlphabetPlayer";
import SessionHero from "@/components/SessionHero";
import AlphabetCover from "@/components/AlphabetCover";
import { ALPHABET, ALPHA_VOICE, type AlphaLang } from "@/lib/alphabet";

export function generateStaticParams() {
  return (["en", "es"] as AlphaLang[]).flatMap((lang) => ALPHABET[lang].map((g) => ({ lang, group: String(g.n) })));
}

export default async function AlphabetSession({ params }: { params: Promise<{ lang: string; group: string }> }) {
  const p = await params;
  const lang = p.lang as AlphaLang;
  const g = ALPHABET[lang]?.find((x) => String(x.n) === p.group);
  if (!g) notFound();
  const ui = ALPHA_VOICE[lang].ui;
  return (
    <div lang={ui}>
      <SessionHero
        cover={<AlphabetCover letters={g.letters.map((l) => l.ch)} n={g.n} id={`h${lang}${g.n}`} />}
        back={<><a href={`/alphabet/${lang}`}>← {ui === "es" ? "El alfabeto" : "The alphabet"}</a> · {ui === "es" ? "Sesión" : "Session"} {g.n} / {ALPHABET[lang].length}</>}
        title={g.title}
      >
        <p>{lang === "es" ? (
          <>
            🇪🇸 <strong>This is the Spanish alphabet</strong>, for English speakers learning Spanish. Each letter is said the Spanish way (A is &quot;ah&quot;, not
            &quot;ay&quot;), and the phone listens for Spanish. Learning English instead? <a href="/alphabet/en/1">The English alphabet →</a>
          </>
        ) : (
          <>
            🇬🇧 <strong>Este es el alfabeto inglés</strong>, para hispanohablantes. Cada letra se dice a la inglesa, como en Londres (la A es «ei»), y el móvil escucha en
            inglés. ¿Aprendes español? <a href="/alphabet/es/1">El alfabeto español →</a>
          </>
        )}</p>
      <p className="note">{ui === "es" ? "Auriculares puestos. Pulsa empezar y repite cada letra en voz alta." : "Headphones on. Press start and say each letter out loud."}</p>
      </SessionHero>
      <AlphabetPlayer lang={lang} group={g.n} />
    </div>
  );
}
