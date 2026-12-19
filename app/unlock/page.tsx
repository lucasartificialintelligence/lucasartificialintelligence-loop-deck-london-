"use client";
/**
 * Unlock (19 Dec): buy, collect your key after paying, use a key on this device, see your credits, top up, free this
 * device when you change phone. No account: the key is the proof of purchase, kept on this device and in its backup.
 * When payments are off (the default), it simply says everything is free.
 */
import { useEffect, useState } from "react";
import { activateKey, clearEntitlement, licenceDevice, loadEntitlement, refreshEntitlement, type Entitlement } from "@/lib/entitlements";
import { isKeyFormat, tidyKey } from "@/lib/licence";
import { DIRECTION_KEY } from "@/lib/spanish";
import CohortSeats from "@/components/CohortSeats";

type Item = { sku: string; label: { en: string; es: string }; price: string | null };

const T = {
  en: {
    title: "🔓 Unlock",
    free: "Everything in Loop Deck is free right now. Nothing to buy.",
    noAccount: "No account. Your key is the proof of purchase: it's kept on this device and in your backup file. Keep a copy somewhere safe.",
    adults: "Purchases are for adults (18+). Payment is handled by Stripe; Loop Deck never sees your card.",
    buy: "Buy",
    paste: "Have a key? Paste it here",
    use: "Use on this device",
    yours: "On this device",
    credits: "London Mate credits",
    packs: "Packs",
    none: "None",
    refresh: "↻ Refresh",
    topup: "＋ Top up credits",
    release: "Remove this device",
    released: "This device is off the key. Use the key on your new phone.",
    waiting: "Payment received. Making your key…",
    yourKey: "Your key",
    copy: "Copy",
    copied: "Copied",
    save: "Save as a file",
    topped: (n: number) => `${n} credits added to your key.`,
    why: { unknown: "That key wasn't found. Check it and try again.", revoked: "That key has been cancelled.", expired: "That key has expired.", full: "That key is already on its maximum number of devices. On an old device, open this page and tap \"Remove this device\".", off: "Payments aren't switched on.", network: "No connection. Try again." } as Record<string, string>,
    bad: "That doesn't look like a Loop Deck key (LD-XXXX-XXXX).",
  },
  es: {
    title: "🔓 Desbloquear",
    free: "Todo en Loop Deck es gratis ahora mismo. No hay nada que comprar.",
    noAccount: "Sin cuenta. Tu código es tu prueba de compra: se guarda en este dispositivo y en tu copia de seguridad. Guarda una copia en un sitio seguro.",
    adults: "Las compras son para adultos (18+). El pago lo gestiona Stripe; Loop Deck nunca ve tu tarjeta.",
    buy: "Comprar",
    paste: "¿Tienes un código? Pégalo aquí",
    use: "Usar en este dispositivo",
    yours: "En este dispositivo",
    credits: "Créditos de London Mate",
    packs: "Packs",
    none: "Ninguno",
    refresh: "↻ Actualizar",
    topup: "＋ Recargar créditos",
    release: "Quitar este dispositivo",
    released: "Este dispositivo ya no usa el código. Úsalo en tu móvil nuevo.",
    waiting: "Pago recibido. Preparando tu código…",
    yourKey: "Tu código",
    copy: "Copiar",
    copied: "Copiado",
    save: "Guardar como archivo",
    topped: (n: number) => `${n} créditos añadidos a tu código.`,
    why: { unknown: "No encontramos ese código. Revísalo y vuelve a probar.", revoked: "Ese código se ha cancelado.", expired: "Ese código ha caducado.", full: "Ese código ya está en el máximo de dispositivos. En uno antiguo, abre esta página y toca «Quitar este dispositivo».", off: "Los pagos no están activados.", network: "Sin conexión. Vuelve a probar." } as Record<string, string>,
    bad: "Eso no parece un código de Loop Deck (LD-XXXX-XXXX).",
  },
};

export default function Unlock() {
  // The address's ?session_id= (back from Stripe) and ?c=es, read once on the device.
  const [q, setQ] = useState<URLSearchParams | null>(null);
  useEffect(() => setQ(new URLSearchParams(location.search)), []);
  const [ui, setUi] = useState<"en" | "es">("es");
  const [on, setOn] = useState<boolean | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [ent, setEnt] = useState<Entitlement | null>(null);
  const [typed, setTyped] = useState("");
  const [msg, setMsg] = useState("");
  const [fresh, setFresh] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const t = T[ui];

  useEffect(() => {
    if (!q) return;
    try {
      setUi(q.get("c") === "es" || localStorage.getItem(DIRECTION_KEY) === "en_to_es" ? "en" : "es");
    } catch {
      /* private mode */
    }
    setEnt(loadEntitlement());
    void fetch("/api/checkout")
      .then((r) => r.json())
      .then((j: { on: boolean; items: Item[] }) => (setOn(j.on), setItems(j.items || [])))
      .catch(() => setOn(false));
    void refreshEntitlement().then((e) => e && setEnt(e));
  }, [q]);

  // Back from Stripe: collect the key (the webhook may take a few seconds), then use it here straight away.
  useEffect(() => {
    const sid = q?.get("session_id");
    if (!sid) return;
    let stop = false;
    setMsg(t.waiting);
    (async () => {
      for (let i = 0; i < 20 && !stop; i++) {
        const r = await fetch(`/api/checkout/claim?session_id=${encodeURIComponent(sid)}`).catch(() => null);
        const j = r && r.ok ? ((await r.json()) as { ready: boolean; key?: string; topup?: number }) : null;
        if (j?.ready) {
          if (j.key) {
            setFresh(j.key);
            const e = await activateKey(j.key);
            if (typeof e !== "string") setEnt(e);
            setMsg("");
          } else if (j.topup) {
            setMsg(t.topped(j.topup));
            const e = await refreshEntitlement();
            if (e) setEnt(e);
          }
          return;
        }
        await new Promise((res) => setTimeout(res, 2000));
      }
    })();
    return () => {
      stop = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, ui]);

  const use = async (k: string) => {
    const key = tidyKey(k);
    if (!isKeyFormat(key)) return setMsg(t.bad);
    setBusy(true);
    const e = await activateKey(key);
    setBusy(false);
    if (typeof e === "string") return setMsg(t.why[e] ?? t.why.unknown!);
    setEnt(e);
    setTyped("");
    setMsg("");
  };
  const buy = async (sku: string) => {
    setBusy(true);
    const r = await fetch("/api/checkout", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sku, topUpKey: sku === "credits-150" ? ent?.key : undefined }) }).catch(() => null);
    const j = r ? ((await r.json().catch(() => ({}))) as { url?: string; error?: string }) : {};
    setBusy(false);
    if (j.url) location.href = j.url;
    else setMsg(j.error || t.why.network!);
  };
  const release = async () => {
    if (!ent) return;
    const r = await fetch("/api/entitlements/release", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ key: ent.key, device: licenceDevice() }) }).catch(() => null);
    if (r?.ok) {
      clearEntitlement();
      setEnt(null);
      setMsg(t.released);
    }
  };
  const copy = async (k: string) => {
    try {
      await navigator.clipboard.writeText(k);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* the key is on screen to copy by hand */
    }
  };
  const saveFile = (k: string) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([`Loop Deck key: ${k}\n\nOpen ${location.origin}/unlock and paste it to use it on another device.\n`], { type: "text/plain" }));
    a.download = "loop-deck-key.txt";
    a.click();
  };

  return (
    <div className="unlock" lang={ui}>
      <h1>{t.title}</h1>
      {on === false && !ent && <p className="lead">{t.free}</p>}
      {msg && <p className="unlock-msg" role="status">{msg}</p>}

      {fresh && (
        <section className="unlock-key">
          <h2>{t.yourKey}</h2>
          <code>{fresh}</code>
          <div className="row">
            <button className="btn" onClick={() => void copy(fresh)}>
              {copied ? t.copied : t.copy}
            </button>
            <button className="btn ghost" onClick={() => saveFile(fresh)}>
              {t.save}
            </button>
          </div>
          <p className="note">{t.noAccount}</p>
        </section>
      )}

      {ent && (
        <section className="unlock-mine">
          <h2>{t.yours}</h2>
          <p>
            <code>{ent.key.replace(/-[A-Z0-9]{4}$/, "-••••")}</code>
          </p>
          <p>
            {t.credits}: <b>{ent.credits}</b> · {t.packs}: <b>{ent.packs.length ? ent.packs.join(", ") : t.none}</b>
          </p>
          <div className="row">
            <button className="btn ghost small" onClick={() => void refreshEntitlement().then((e) => e && setEnt(e))}>
              {t.refresh}
            </button>
            {on && ent.kind !== "student_voucher" && items.some((i) => i.sku === "credits-150") && (
              <button className="btn small" disabled={busy} onClick={() => void buy("credits-150")}>
                {t.topup}
              </button>
            )}
            {on && (
              <button className="btn ghost small" onClick={() => void release()}>
                {t.release}
              </button>
            )}
          </div>
          {ent.kind === "cohort_admin" && <CohortSeats ui={ui} />}
        </section>
      )}

      {on && items.length > 0 && (
        <section className="unlock-buy">
          <ul>
            {items.map((i) => (
              <li key={i.sku}>
                <span>{i.label[ui]}</span>
                {i.price && <b>{i.price}</b>}
                <button className="btn small" disabled={busy} onClick={() => void buy(i.sku)}>
                  {t.buy}
                </button>
              </li>
            ))}
          </ul>
          <p className="note">{t.adults}</p>
        </section>
      )}

      {on && (
        <section className="unlock-paste">
          <label>
            {t.paste}
            <input value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="LD-XXXX-XXXX" autoCapitalize="characters" spellCheck={false} />
          </label>
          <button className="btn" disabled={busy || !typed.trim()} onClick={() => void use(typed)}>
            {t.use}
          </button>
          <p className="note">{t.noAccount}</p>
        </section>
      )}
    </div>
  );
}
