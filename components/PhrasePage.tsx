/**
 * One phrase page (27 Dec, growth #7): the phrase, how to say it, a button to hear it, where it's practised out loud,
 * and more phrases from the same lesson. Server-rendered so search engines read it whole.
 */
import PhraseHear from "@/components/PhraseHear";
import { related, type Phrase } from "@/lib/phrase-pages";
import "@/styles/feat-gift.css";

export default function PhrasePage({ p }: { p: Phrase }) {
  const ui = p.course === "es" ? "en" : "es";
  const en = ui === "en";
  const base = p.course === "es" ? "/how-to-say" : "/como-se-dice";
  const more = related(p);
  return (
    <article className="phrase" lang={ui}>
      <nav className="lhero-back" aria-label={en ? "Back" : "Volver"}>
        <a href={base}>← {en ? "Spanish phrasebook" : "Frases en inglés"}</a>
      </nav>
      <h1>{en ? `How to say “${p.from.replace(/[.]$/, "")}” in Spanish` : `Cómo se dice «${p.from.replace(/[.]$/, "")}» en inglés`}</h1>
      {p.context && <p className="note">{en ? `Said ${p.context.charAt(0).toLowerCase()}${p.context.slice(1)}.` : `Dicho ${p.context.charAt(0).toLowerCase()}${p.context.slice(1)}.`}</p>}
      <section className="card phrase-answer">
        <p className="phrase-to" lang={p.course} translate="no">
          {p.to}
        </p>
        {p.also.length > 0 && (
          <p className="note">
            {en ? "Also right: " : "También vale: "}
            <span lang={p.course}>{p.also.join(" · ")}</span>
          </p>
        )}
        <PhraseHear text={p.to} lang={p.course} ui={ui} />
        <p className="note">{en ? "Spain Spanish, as you'll hear it in Madrid." : "Inglés de Londres, como lo vas a oír allí."}</p>
      </section>
      <section className="card phrase-practise">
        <h2>{en ? "Say it out loud" : "Dilo en voz alta"}</h2>
        <p>{en ? `It's practised in the lesson “${p.lesson.title}”: you hear the English, say it in Spanish, and your phone checks you. Free, no account.` : `Se practica en la lección «${p.lesson.title}»: oyes el español, lo dices en inglés y el móvil te corrige. Gratis, sin cuenta.`}</p>
        <a className="btn" href={p.lesson.href}>
          🎙️ {en ? "Practise it out loud" : "Practícalo en voz alta"} →
        </a>
      </section>
      {more.length > 0 && (
        <section className="phrase-more">
          <h2>{en ? "More from the same lesson" : "Más de la misma lección"}</h2>
          <ul>
            {more.map((x) => (
              <li key={x.slug}>
                <a href={`${base}/${x.slug}`}>{x.from}</a> <span lang={x.course}>→ {x.to}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
