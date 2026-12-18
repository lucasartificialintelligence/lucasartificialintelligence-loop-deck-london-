import { notFound } from "next/navigation";
import { ALPHA_VOICE, type AlphaLang } from "@/lib/alphabet";
import { SOUNDS, coverMouth, coverWords } from "@/lib/sounds";
import SoundCover from "@/components/SoundCover";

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
      <ol className="howread">
        <li>
          <b>1</b> {ui === "es" ? "Mira cómo se pone la boca" : "See where your mouth goes"}
        </li>
        <li>
          <b>2</b> {ui === "es" ? "Escucha la palabra" : "Hear the word"}
        </li>
        <li>
          <b>3</b> {ui === "es" ? "Dila: el móvil te escucha" : "Say it: the phone listens"}
        </li>
      </ol>
      <ul className="bookshelf alphashelf">
        {SOUNDS[lang].map((g) => (
          <li key={g.n}>
            <a className={`bookcard lv-${["beginner", "intermediate", "advanced"][(g.n - 1) % 3]}`} href={`/sounds/${lang}/${g.n}`}>
              <span className="bookcard-cover">
                <SoundCover words={coverWords(lang, g.n)} n={g.n} id={`${lang}${g.n}`} mouth={coverMouth(lang, g.n)} />
                <span className="bookcard-badge">
                  {ui === "es" ? "Sesión" : "Session"} {g.n}
                </span>
              </span>
              <span className="bookcard-body">
                <strong>{g.title}</strong>
                <span className="bookcard-sub" lang={lang}>
                  {g.letters.map((l) => l.ch).join(" · ")}
                </span>
                <span className="bookcard-meta">
                  👄 {g.letters.length} {ui === "es" ? "palabras" : "words"} · 🎤 ~5 min
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      {/* The 2-minute drill strip (18 Dec): ears first, before the mic scores anything. */}
      <h2 className="drills-h">{ui === "es" ? "Ejercicios de 2 minutos" : "2-minute drills"}</h2>
      <a className="lnext" href={`/sounds/${lang}/pairs`} style={{ ["--c" as string]: "#0ea5e9" }}>
        <span className="lnext-icon" aria-hidden="true">👂</span>
        <span className="lnext-body">
          <small>{ui === "es" ? "Sin micrófono · 10 preguntas" : "No microphone · 10 questions"}</small>
          <strong>{ui === "es" ? "Entrena el oído: ship o sheep, think o sink" : "Ear trainer: pero or perro, papa or papá"}</strong>
        </span>
        <span className="lnext-go" aria-hidden="true">→</span>
      </a>
    </div>
  );
}
