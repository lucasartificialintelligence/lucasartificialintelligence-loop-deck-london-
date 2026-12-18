/**
 * A hints & tips formula card (content/*-tips.ts): the quick reference, shown before the drill. Redesigned 17 Dec (the
 * owner: "how can you improve the layout further"): a header, each row a numbered tile with the phrase big in the
 * chapter colour (--c from the page), examples as chips, and the rules in a highlighted box.
 * `lang`: the language being learnt (the words on the card): es on the Spanish track, en on the English one. The
 * labels are in the learner's own language, the other one.
 */
import type { TipCardData } from "@/lib/types";

const L = {
  es: { formula: "The formula", sayIt: "Say it:", watch: "Watch out", lit: "🔍 Word by word", litHint: "How each phrase is really built. Odd in English, and that's the point." },
  en: { formula: "La fórmula", sayIt: "Pronúncialo:", watch: "Ojo", lit: "🔍 Palabra por palabra", litHint: "Cómo se monta de verdad cada frase. Suena raro en español, y de eso se trata." },
};

export default function TipCard({ card, lang = "es" }: { card: TipCardData; lang?: "es" | "en" }) {
  const t = L[lang];
  return (
    <section className="card tipcard" aria-label={card.title}>
      <header className="tipcard-head">
        <span className="tipcard-badge" aria-hidden="true">
          💡
        </span>
        <span>
          <small>{t.formula}</small>
          <strong>{card.title}</strong>
        </span>
      </header>
      {card.lead && <p className="tipcard-lead">{card.lead}</p>}
      <ol className="tiprows">
        {card.rows.map((r, i) => (
          <li key={r.say}>
            <span className="tiprow-n" aria-hidden="true">
              {i + 1}
            </span>
            <span className="tiprow-body">
              <strong lang={lang}>{r.say}</strong>
              <span className="tipmeans">{r.means}</span>
              {r.then && (
                <span className="tipchips" lang={lang}>
                  {r.then.split(" · ").map((x) => (
                    <span key={x} className="tipchip">
                      {x}
                    </span>
                  ))}
                </span>
              )}
              {r.sound && (
                <span className="tipsound">
                  🔊 {t.sayIt} {r.sound}
                </span>
              )}
            </span>
          </li>
        ))}
      </ol>
      {card.rows.some((r) => r.lit) && (
        <details className="tiplit">
          <summary>{t.lit}</summary>
          <small>{t.litHint}</small>
          <ul>
            {card.rows
              .filter((r) => r.lit)
              .map((r) => (
                <li key={r.say}>
                  <strong lang={lang}>{r.say}</strong>
                  <span>→ «{r.lit}»</span>
                  <em>= {r.means}</em>
                </li>
              ))}
          </ul>
        </details>
      )}
      {card.rule && (
        <p className="tiprule">
          {card.rule.map((x) => (
            <span key={x.from}>
              <strong>{x.from}</strong> → <strong>{x.to}</strong> <span lang={lang}>({x.ex})</span>
            </span>
          ))}
        </p>
      )}
      {card.rules && (
        <div className="tiprules-box">
          <strong>⚠️ {t.watch}</strong>
          <ul className="tiprules">
            {card.rules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      )}
      {card.note && <p className="note">{card.note}</p>}
    </section>
  );
}
