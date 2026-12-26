"use client";
/**
 * Hear yourself next to the model (26 Dec, #12). OFF until the owner says yes (lib/features.ts). When on: say the line,
 * then hear the model and your own take one after the other. Your take lives only in this page's memory: never saved,
 * never sent, gone when you leave or record again. Never shown on a pupil's seat code.
 */
import { useEffect, useRef, useState } from "react";
import { features } from "@/lib/features";
import { loadEntitlement } from "@/lib/entitlements";
import { listen, primeMic, releaseMic } from "@/lib/listen";
import { speak } from "@/lib/audio";
import { recLang } from "@/lib/say-check";

export const hearYourselfOn = (): boolean => {
  if (!features({ NEXT_PUBLIC_LOOP_DECK_HEAR_YOURSELF: process.env.NEXT_PUBLIC_LOOP_DECK_HEAR_YOURSELF }).hearYourself) return false;
  return loadEntitlement()?.kind !== "student_voucher";
};

export default function HearYourself({ model, course }: { model: string; course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const [on, setOn] = useState(false);
  const [url, setUrl] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => setOn(hearYourselfOn()), []);
  // Forget the take when the line changes or the page closes.
  useEffect(() => () => {
    ctl.current?.abort();
    setUrl((u) => (u && URL.revokeObjectURL(u), null));
  }, [model]);
  if (!on) return null;
  const record = async () => {
    setBusy(true);
    if (url) URL.revokeObjectURL(url);
    setUrl(null);
    try {
      await primeMic();
      ctl.current = new AbortController();
      const h = await listen({ ms: 3500 + model.split(/\s+/).length * 500, signal: ctl.current.signal, lang: recLang(course), keepAudio: true });
      if (h.blob) setUrl(URL.createObjectURL(h.blob));
    } finally {
      setBusy(false);
      releaseMic();
    }
  };
  const compare = async () => {
    if (!url) return;
    const a = new AbortController();
    await speak(model, { lang: course, voice: "a", sex: "f", flavour: course === "es" ? "spain" : "neutral", rate: 0.9, signal: a.signal }).catch(() => {});
    await new Audio(url).play().catch(() => {});
  };
  return (
    <p className="rvq-actions hearself">
      <button type="button" className="btn ghost small" disabled={busy} onClick={record}>
        {busy ? (ui === "en" ? "Listening…" : "Te escucho…") : ui === "en" ? "🎙️ Record a take" : "🎙️ Grábate"}
      </button>
      {url && (
        <button type="button" className="btn ghost small" onClick={compare}>
          {ui === "en" ? "🔁 Model, then you" : "🔁 El modelo y luego tú"}
        </button>
      )}
      <small className="muted">{ui === "en" ? "Kept in this page only, never saved or sent." : "Solo en esta página: no se guarda ni se envía."}</small>
    </p>
  );
}
