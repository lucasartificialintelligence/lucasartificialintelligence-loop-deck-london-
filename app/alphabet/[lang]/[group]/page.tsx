import { notFound } from "next/navigation";
import AlphabetPlayer from "@/components/AlphabetPlayer";
import SessionHero from "@/components/SessionHero";
import AlphabetCover from "@/components/AlphabetCover";
import SessionIntro from "@/components/SessionIntro";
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
        <SessionIntro ui={ui} kind="letters" other={lang === "es" ? { href: "/alphabet/en/1", label: "Learning English instead? →" } : { href: "/alphabet/es/1", label: "¿Aprendes español? →" }} />
      </SessionHero>
      <AlphabetPlayer lang={lang} group={g.n} />
    </div>
  );
}
