/** A hints & tips formula card (content/spanish-tips.ts): the quick reference, shown before the drill. */
import type { EsCard } from "@/lib/spanish";

export default function TipCard({ card }: { card: EsCard }) {
  return (
    <section className="card tipcard" aria-label={card.title}>
      <small className="note">💡 {card.title}</small>
      {card.lead && <p style={{ margin: "6px 0" }}>{card.lead}</p>}
      <ol className="tiprows">
        {card.rows.map((r) => (
          <li key={r.say}>
            <strong lang="es">{r.say}</strong> <span className="tipmeans">= {r.means}</span>
            {r.then && <span className="tipthen">+ {r.then}</span>}
            {r.sound && <span className="tipthen">Say it: {r.sound}</span>}
          </li>
        ))}
      </ol>
      {card.rule && (
        <p className="tiprule">
          {card.rule.map((x) => (
            <span key={x.from}>
              <strong>{x.from}</strong> → <strong>{x.to}</strong> <span lang="es">({x.ex})</span>
            </span>
          ))}
        </p>
      )}
      {card.rules && (
        <ul className="tiprules">
          {card.rules.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      )}
      {card.note && <p className="note">{card.note}</p>}
    </section>
  );
}
