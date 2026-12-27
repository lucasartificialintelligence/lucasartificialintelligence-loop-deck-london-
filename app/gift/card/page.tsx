"use client";
/**
 * Back from Stripe with a gift (27 Dec): collect the new key and show it on the card, to print or send. The key is
 * never switched on for this phone, never put in the address bar, and kept only on this screen.
 */
import { useEffect, useState } from "react";
import GiftCard from "@/components/GiftCard";
import "@/styles/feat-gift.css";

export default function Page() {
  const [key, setKey] = useState<string | null>(null);
  const [state, setState] = useState<"wait" | "ready" | "none">("wait");
  const [ui, setUi] = useState<"en" | "es">("es");
  const [site, setSite] = useState("");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setSite(window.location.host);
    try {
      if (localStorage.getItem("loopdeck.direction") === "es") setUi("en");
    } catch {
      /* private mode */
    }
    // Take the session id out of the address bar straight away; this tab keeps it so a reload still works.
    let sid = q.get("session_id");
    try {
      if (sid) sessionStorage.setItem("loopdeck.gift-session", sid);
      else sid = sessionStorage.getItem("loopdeck.gift-session");
    } catch {
      /* private mode */
    }
    window.history.replaceState(null, "", "/gift/card");
    if (!sid) return setState("none");
    let stop = false;
    (async () => {
      for (let i = 0; i < 20 && !stop; i++) {
        const r = await fetch(`/api/checkout/claim?session_id=${encodeURIComponent(sid)}`).catch(() => null);
        const j = r && r.ok ? ((await r.json()) as { ready: boolean; key?: string }) : null;
        if (j?.ready && j.key) {
          setKey(j.key);
          setState("ready");
          return;
        }
        await new Promise((res) => setTimeout(res, 2000));
      }
      setState("none");
    })();
    return () => {
      stop = true;
    };
  }, []);
  const en = ui === "en";
  const send = async () => {
    if (!key) return;
    const text = en ? `A gift for you: a year of Loop Deck Plus. Open ${site}/unlock and type this key: ${key}` : `Un regalo para ti: un año de Loop Deck Plus. Abre ${site}/unlock y escribe esta clave: ${key}`;
    if (navigator.share) await navigator.share({ text }).catch(() => undefined);
    else await navigator.clipboard?.writeText(text).catch(() => undefined);
  };
  return (
    <div lang={ui} className="gift-page">
      {state === "wait" && <p className="note">{en ? "Getting your gift key ready…" : "Preparando la clave del regalo…"}</p>}
      {state === "none" && (
        <p className="note">
          {en ? "No gift to show here yet. If you've just paid, reload this page in a minute; if it still isn't here, write to us from the help page." : "Aquí todavía no hay ningún regalo. Si acabas de pagar, recarga la página en un minuto; si sigue sin salir, escríbenos desde la página de ayuda."}
        </p>
      )}
      {state === "ready" && key && (
        <>
          <div className="gift-actions no-print">
            <button className="btn" onClick={() => window.print()}>
              🖨️ {en ? "Print the card" : "Imprimir la tarjeta"}
            </button>
            <button className="btn ghost" onClick={() => void send()}>
              💬 {en ? "Send as a message" : "Enviar en un mensaje"}
            </button>
          </div>
          <p className="note no-print">{en ? "Keep the key safe until you hand it over: anyone with it can use it. It isn't switched on for your phone." : "Guarda la clave hasta entregarla: quien la tenga puede usarla. A tu móvil no se le ha activado."}</p>
          <GiftCard keyText={key} ui={ui} site={site} />
        </>
      )}
    </div>
  );
}
