"use client";
/** Credits left for London Mate (19 Dec), shown only when payments are on and this device has a key. */
import { useEffect, useState } from "react";
import { loadEntitlement, refreshEntitlement } from "@/lib/entitlements";

export default function CreditBadge({ ui, credits }: { ui: "en" | "es"; credits?: number | null }) {
  const [n, setN] = useState<number | null>(null);
  useEffect(() => {
    setN(loadEntitlement()?.credits ?? null);
    void refreshEntitlement().then((e) => e && setN(e.credits));
  }, []);
  const shown = typeof credits === "number" ? credits : n;
  if (shown === null) return null;
  return (
    <a className={`creditbadge ${shown < 5 ? "low" : ""}`} href="/unlock" title={ui === "es" ? "Créditos de London Mate" : "London Mate credits"}>
      🪙 {shown} {ui === "es" ? "créditos" : "credits"}
    </a>
  );
}
