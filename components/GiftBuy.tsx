"use client";
/**
 * Buy as a gift (27 Dec). Lists what's on sale (from /api/checkout, which is empty while payments are off) and sends
 * the buyer to Stripe with gift: true, so they come back to a printable card instead of unlocking their own phone.
 */
import { useEffect, useState } from "react";

type Item = { sku: string; label: { en: string; es: string }; price: string | null };
const GIFTABLE = (sku: string) => sku === "complete-bundle" || sku === "family-bundle" || sku.startsWith("pack-");

export default function GiftBuy({ ui }: { ui: "en" | "es" }) {
  const en = ui === "en";
  const [items, setItems] = useState<Item[] | null>(null);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    void fetch("/api/checkout")
      .then((r) => (r.ok ? r.json() : { items: [] }))
      .then((j: { items?: Item[] }) => setItems((j.items ?? []).filter((i) => GIFTABLE(i.sku))))
      .catch(() => setItems([]));
  }, []);
  const buy = async (sku: string) => {
    setMsg(en ? "Opening the payment page…" : "Abriendo la página de pago…");
    const r = await fetch("/api/checkout", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sku, gift: true }) }).catch(() => null);
    const j = r ? ((await r.json().catch(() => ({}))) as { url?: string; error?: string }) : {};
    if (j.url) window.location.href = j.url;
    else setMsg(j.error ?? (en ? "That didn't work. Try again in a moment." : "No ha funcionado. Prueba otra vez en un momento."));
  };
  return (
    <section className="card gift-buy">
      <h2>{en ? "How it works" : "Cómo funciona"}</h2>
      <ol>
        <li>{en ? "You buy the gift here." : "Compras el regalo aquí."}</li>
        <li>{en ? "You get a card with a key, to print or send as a message. Nothing is switched on for your own phone." : "Te sale una tarjeta con una clave, para imprimir o enviar en un mensaje. A tu móvil no se le activa nada."}</li>
        <li>{en ? "They type the key whenever they're ready." : "La otra persona escribe la clave cuando quiera."}</li>
      </ol>
      {items === null ? null : items.length ? (
        <div className="gift-items">
          {items.map((i) => (
            <button key={i.sku} className="btn" onClick={() => void buy(i.sku)}>
              🎁 {i.label[ui]}
              {i.price ? ` · ${i.price}` : ""}
            </button>
          ))}
        </div>
      ) : (
        <p className="note">
          <span className="btn ghost" aria-disabled="true">
            {en ? "On sale soon" : "A la venta pronto"}
          </span>{" "}
          {en ? "Gifts open when Loop Deck starts selling. This is what the card will look like." : "Los regalos se abren cuando Loop Deck empiece a vender. Así será la tarjeta."}
        </p>
      )}
      {msg && (
        <p className="note" role="status">
          {msg}
        </p>
      )}
    </section>
  );
}
