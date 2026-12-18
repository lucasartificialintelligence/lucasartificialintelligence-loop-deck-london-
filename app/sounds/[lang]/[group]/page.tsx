import { notFound } from "next/navigation";
import AlphabetPlayer from "@/components/AlphabetPlayer";
import SessionHero from "@/components/SessionHero";
import SoundCover from "@/components/SoundCover";
import { ALPHA_VOICE, type AlphaLang } from "@/lib/alphabet";
import { SOUNDS, coverMouth, coverWords } from "@/lib/sounds";
import SessionIntro from "@/components/SessionIntro";

export function generateStaticParams() {
  return (["en", "es"] as AlphaLang[]).flatMap((lang) => SOUNDS[lang].map((g) => ({ lang, group: String(g.n) })));
}

export default async function SoundSession({ params }: { params: Promise<{ lang: string; group: string }> }) {
  const p = await params;
  const lang = p.lang as AlphaLang;
  const g = SOUNDS[lang]?.find((x) => String(x.n) === p.group);
  if (!g) notFound();
  const ui = ALPHA_VOICE[lang].ui;
  return (
    <div lang={ui}>
      <SessionHero
        cover={<SoundCover words={coverWords(lang, g.n)} n={g.n} id={`h${lang}${g.n}`} mouth={coverMouth(lang, g.n)} />}
        back={<><a href={`/sounds/${lang}`}>← {ui === "es" ? "Los sonidos" : "The sounds"}</a> · {ui === "es" ? "Sesión" : "Session"} {g.n} / {SOUNDS[lang].length}</>}
        title={g.title}
      >
        <SessionIntro ui={ui} kind="sounds" />
      </SessionHero>
      <AlphabetPlayer lang={lang} group={g.n} set="sounds" />
    </div>
  );
}
