import { notFound } from "next/navigation";
import AlphabetPlayer from "@/components/AlphabetPlayer";
import SessionHero from "@/components/SessionHero";
import SoundCover from "@/components/SoundCover";
import { ALPHA_VOICE, type AlphaLang } from "@/lib/alphabet";
import { SOUNDS, coverMouth } from "@/lib/sounds";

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
        cover={<SoundCover words={g.letters.map((l) => l.ch)} n={g.n} id={`h${lang}${g.n}`} mouth={coverMouth(lang, g.n)} />}
        back={<><a href={`/sounds/${lang}`}>← {ui === "es" ? "Los sonidos" : "The sounds"}</a> · {ui === "es" ? "Sesión" : "Session"} {g.n} / {SOUNDS[lang].length}</>}
        title={g.title}
      >
        <p>{lang === "es" ? (
          <>
            🇪🇸 <strong>The sounds of Spanish</strong>, for English speakers. You&apos;ll hear each sound in real Spanish words, slowly, and say them back. The phone listens for Spanish.
          </>
        ) : (
          <>
            🇬🇧 <strong>Los sonidos del inglés</strong>, para hispanohablantes. Oirás cada sonido en palabras inglesas reales, despacio, y las repetirás. El móvil escucha en inglés.
          </>
        )}</p>
      </SessionHero>
      <AlphabetPlayer lang={lang} group={g.n} set="sounds" />
    </div>
  );
}
