"use client";
/**
 * The paywall for a page in a paid pack (19 Dec). Does nothing while lib/paid-packs PAID_PACKS is empty (the default)
 * or payments are off. Honest limit: it's a gate on the screen, not a lock on the content (lessons are part of the
 * site's code), which suits low-price packs; anything that costs us money per use (AI) is checked on the server.
 */
import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { packFor } from "@/lib/paid-packs";
import { hasPack } from "@/lib/entitlements";
import { DIRECTION_KEY } from "@/lib/spanish";

export default function PackGate({ children }: { children?: ReactNode }) {
  const path = usePathname() || "/";
  const pack = packFor(path);
  const [locked, setLocked] = useState(false);
  const [ui, setUi] = useState<"en" | "es">("es");
  useEffect(() => {
    if (!pack || hasPack(pack.id)) return setLocked(false);
    try {
      setUi(localStorage.getItem(DIRECTION_KEY) === "en_to_es" ? "en" : "es");
    } catch {
      /* private mode */
    }
    let live = true;
    void fetch("/api/checkout")
      .then((r) => r.json())
      .then((j: { on: boolean }) => live && setLocked(!!j.on))
      .catch(() => null);
    return () => {
      live = false;
    };
  }, [pack]);
  if (!locked || !pack) return <>{children}</>;
  return (
    <div className="packgate" lang={ui}>
      <h1>🔒 {pack.label[ui]}</h1>
      <p>{ui === "es" ? "Esta parte está en un pack de pago. Lo demás de Loop Deck sigue gratis." : "This part is in a paid pack. The rest of Loop Deck stays free."}</p>
      <a className="btn wide" href="/unlock">
        {ui === "es" ? "Ver el pack" : "See the pack"}
      </a>
    </div>
  );
}
