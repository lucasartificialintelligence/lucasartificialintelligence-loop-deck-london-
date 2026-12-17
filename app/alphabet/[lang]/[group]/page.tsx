import { notFound } from "next/navigation";
import AlphabetPlayer from "@/components/AlphabetPlayer";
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
      <p className="note">
        <a href={`/alphabet/${lang}`}>← {ui === "es" ? "El alfabeto" : "The alphabet"}</a> · {ui === "es" ? "Sesión" : "Session"} {g.n} / {ALPHABET[lang].length}
      </p>
      <h1>{g.title}</h1>
      <p className="note">{ui === "es" ? "Auriculares puestos. Pulsa empezar y repite cada letra en voz alta." : "Headphones on. Press start and say each letter out loud."}</p>
      <AlphabetPlayer lang={lang} group={g.n} />
    </div>
  );
}
