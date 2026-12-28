import "@/styles/feat-pr.css";
import type { Metadata } from "next";
import { FREE, money, plansFor, yearSaving } from "@/content/pricing";
import { paidOn } from "@/lib/paid";

export const metadata: Metadata = { title: "Prices · Loop Deck" };

const T = {
  es: {
    h: "Precios",
    lead: "Casi todo Loop Deck es gratis, y lo seguirá siendo. Pagas solo si quieres más.",
    planned: "Estos son los precios previstos. Todavía no se vende nada: ahora mismo todo es gratis.",
    buy: "Comprar en Desbloquear",
    free: "Gratis, para siempre",
    freeSub: "Sin cuenta y sin tarjeta. Funciona en tu móvil.",
    start: "Empieza gratis",
    exVat: "+ IVA",
    pick: "Nuestra recomendación",
    get: "Comprar",
    soon: "A la venta muy pronto",
    invoice: "Pedir factura",
    honest:
      "La práctica de exámenes es independiente: no tiene relación con el Home Office ni con ningún organismo oficial, y no promete un aprobado. Tu nivel de preparación es una estimación de Loop Deck, no un certificado. Las compras son para mayores de 18 años, y el pago lo gestiona Stripe.",
    whereH: "Dónde vive cada cosa",
    where: [
      ["En tu móvil", "Tu progreso, tus notas, tu repaso y tus frases guardadas."],
      ["Si compras", "Tu clave (LD-…) se guarda en el móvil. El servidor guarda la clave cifrada, qué desbloquea y los créditos que te quedan. Ningún nombre ni correo."],
      ["Tu tarjeta", "La gestiona Stripe. Loop Deck nunca la ve."],
      ["Móvil nuevo", "Un toque guarda todo en un archivo; lo abres en el móvil nuevo. Tu clave y tus créditos van con él."],
    ] as [string, string][],
    freeNote: "Lo gratis sigue siendo generoso: todo lo de «Gratis, para siempre», sin tarjeta.",
  },
  en: {
    h: "Prices",
    lead: "Almost all of Loop Deck is free, and it stays that way. You only pay if you want more.",
    planned: "These are the planned prices. Nothing is on sale yet: right now everything is free.",
    buy: "Buy on the Unlock page",
    free: "Free, for good",
    freeSub: "No account and no card. It works on your phone.",
    start: "Start free",
    exVat: "+ VAT",
    pick: "Our pick",
    get: "Buy",
    soon: "On sale soon",
    invoice: "Ask for an invoice",
    honest:
      "The exam practice is independent: it isn't connected to the Instituto Cervantes, the Spanish government or any exam board, and it doesn't promise a pass. Your readiness is Loop Deck's estimate, not a certificate. Purchases are for adults (18+), and payment is handled by Stripe.",
    whereH: "Where each thing lives",
    where: [
      ["On your phone", "Your progress, scores, review and saved phrases."],
      ["If you buy", "Your key (LD-…) stays on the phone. The server keeps a scrambled copy of the key, what it unlocks and the credits you have left. No name or email."],
      ["Your card", "Handled by Stripe. Loop Deck never sees it."],
      ["New phone", "One tap saves everything to a file; open it on the new phone. Your key and credits go with it."],
    ] as [string, string][],
    freeNote: "The free part stays generous: everything under “Free, for good”, with no card.",
  },
};

/** /pricing: English course (page in Spanish). ?c=es: Spanish course (page in English). Planned prices: see content/pricing.ts. */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const c = (await searchParams).c === "es" ? "es" : "en";
  const ui = c === "en" ? "es" : "en";
  const tx = T[ui];
  const onSale = paidOn();
  return (
    <div className="pricing" lang={ui}>
      <header className="pr-hero">
        <h1>{tx.h}</h1>
        <p className="pr-lead">{tx.lead}</p>
        <p className={onSale ? "pr-status on" : "pr-status"}>{onSale ? <a href="/unlock">{tx.buy} →</a> : tx.planned}</p>
      </header>

      <section className="pr-free card">
        <div>
          <h2>🎉 {tx.free}</h2>
          <p className="note">{tx.freeSub}</p>
          <a className="btn" href={c === "es" ? "/spanish" : "/"}>{tx.start}</a>
        </div>
        <ul>
          {FREE[c].map((f) => (
            <li key={f.en}>✓ {f[ui]}</li>
          ))}
        </ul>
      </section>

      {/* 28 Dec (the owner's list): show what a learner gets, not just what it costs. Practise, get feedback, see the next step. */}
      <section className="card pr-sample">
        <h2>📋 {ui === "en" ? "What you get: a level report that tells you what to do next" : "Lo que recibes: un informe de nivel que te dice qué hacer ahora"}</h2>
        <p className="note">
          {ui === "en"
            ? "Speak, get your score line by line, and see where you are, what it means and your next three steps. Free, on every course. It's an estimate, not a certificate."
            : "Hablas, recibes tu nota frase a frase y ves dónde estás, qué significa y tus tres próximos pasos. Gratis, en cada curso. Es una estimación, no un certificado."}
        </p>
        <a className="btn ghost" href={c === "es" ? "/level?c=es&demo=1" : "/level?demo=1"}>
          {ui === "en" ? "See a sample report →" : "Ver un informe de muestra →"}
        </a>
      </section>

      {plansFor(c).map((g) => (
        <section key={g.id} className="pr-group">
          <h2>{g.title[ui]}</h2>
          <p className="note">{g.intro[ui]}</p>
          <div className="pr-grid">
            {g.plans.map((p) => (
              <article key={p.id} className={p.pick ? "pr-plan pick" : "pr-plan"}>
                {p.pick && <span className="pr-badge">{tx.pick}</span>}
                <div className="pr-icon" aria-hidden="true">{p.icon}</div>
                <h3>{p.name[ui]}</h3>
                <p className="pr-who">{p.who[ui]}</p>
                <p className="pr-price">
                  <b>{money(p.price, ui)}</b> <span>{p.exVat ? `${tx.exVat} · ` : ""}{p.per[ui]}</span>
                </p>
                {yearSaving(p, ui) && <p className="pr-save">{yearSaving(p, ui)}</p>}
                <ul>
                  {p.includes.map((i) => (
                    <li key={i.en}>{i[ui]}</li>
                  ))}
                </ul>
                {/* Every plan says how to get it (20 Dec): a button to the Unlock page once payments are on; until then, honest "soon". */}
                {onSale ? (
                  <a className="btn pr-buy" href={`/unlock${c === "es" ? "?c=es" : ""}#${p.id}`}>
                    {p.exVat ? tx.invoice : tx.get} →
                  </a>
                ) : (
                  <span className="btn ghost pr-buy" aria-disabled="true">
                    {tx.soon}
                  </span>
                )}
                {p.more && (
                  <a className="btn ghost pr-buy" href={`${p.more.href}${c === "es" ? "?c=es" : ""}`}>
                    {p.more.label[ui]} →
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      ))}

      <section className="card pr-where">
        <h2>🔐 {tx.whereH}</h2>
        <dl className="pr-where-rows">
          {tx.where.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>
                {v}
                {k === tx.where[3]![0] && (
                  <>
                    {" "}
                    <a href={c === "es" ? "/backup?c=es" : "/backup"}>{ui === "es" ? "Ir a Móvil nuevo →" : "Go to New phone →"}</a>
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
        <p className="note">{tx.freeNote}</p>
      </section>

      <p className="note pr-honest">{tx.honest}</p>
    </div>
  );
}
