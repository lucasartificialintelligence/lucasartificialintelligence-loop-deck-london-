"use client";
/**
 * Add Loop Deck to the home screen (27 Dec, growth #8): a small bar after the third visit, on both courses, in the
 * screen's language. Android and desktop Chrome get the browser's own install button; iPhone and iPad get the two
 * steps. "Later" hides it for a week; "No thanks" for good. Never shown inside the installed app.
 */
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { spanishTrack } from "@/lib/track";
import { countSession, NUDGE_KEY, shouldNudge } from "@/lib/sessions";

type Prompt = Event & { prompt: () => Promise<void>; userChoice?: Promise<{ outcome: string }> };

export default function InstallNudge() {
  const path = usePathname() || "/";
  const [kind, setKind] = useState<"" | "button" | "ios">("");
  const [ui, setUi] = useState<"en" | "es">("es");
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    setUi(spanishTrack(path, q.get("learn"), q.get("c")) ? "en" : "es");
  }, [path]);
  useEffect(() => {
    // Only on home pages: lessons, scenes and drills keep their buttons along the bottom of the screen.
    if (!(["/", "/spanish", "/start", "/today", "/map"].includes(path) || path.startsWith("/hub/"))) return;
    const standalone = window.matchMedia?.("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone;
    if (standalone) return;
    let n = 0;
    let choice: string | null = null;
    try {
      n = countSession();
      choice = localStorage.getItem(NUDGE_KEY);
    } catch {
      return;
    }
    if (!shouldNudge(n, choice)) return;
    const pick = () => {
      if ((window as unknown as { __installPrompt?: Prompt }).__installPrompt) setKind("button");
      else if (/iPhone|iPad|iPod/.test(navigator.userAgent)) setKind("ios");
    };
    pick();
    // The browser's offer can arrive a moment after the page.
    const t = setTimeout(pick, 3000);
    return () => clearTimeout(t);
  }, [path]);
  const save = (v: string) => {
    try {
      localStorage.setItem(NUDGE_KEY, v);
    } catch {
      /* private mode */
    }
    setKind("");
  };
  if (!kind) return null;
  const en = ui === "en";
  const install = async () => {
    const p = (window as unknown as { __installPrompt?: Prompt }).__installPrompt;
    if (!p) return;
    await p.prompt();
    const r = await p.userChoice?.catch(() => null);
    save(r?.outcome === "accepted" ? "installed" : `later:${Date.now()}`);
  };
  return (
    <aside className="install-nudge" lang={ui} role="complementary" aria-label={en ? "Add to home screen" : "Añadir a la pantalla de inicio"}>
      <span className="install-ico" aria-hidden="true">
        📲
      </span>
      <div>
        <b>{en ? "Put Loop Deck on your home screen" : "Pon Loop Deck en tu pantalla de inicio"}</b>
        <p>
          {kind === "ios"
            ? en
              ? "In Safari, tap Share (the square with an arrow), then “Add to Home Screen”. It opens like an app and keeps playing with the screen locked."
              : "En Safari, toca Compartir (el cuadrado con la flecha) y luego «Añadir a pantalla de inicio». Se abre como una app y sigue sonando con la pantalla bloqueada."
            : en
              ? "It opens like an app, keeps playing with the screen locked, and works offline for lessons you've played."
              : "Se abre como una app, sigue sonando con la pantalla bloqueada y funciona sin conexión con las lecciones que ya has hecho."}
        </p>
      </div>
      <div className="install-btns">
        {kind === "button" && (
          <button className="btn" onClick={() => void install()}>
            {en ? "Add it" : "Añadir"}
          </button>
        )}
        <button className="btn ghost" onClick={() => save(`later:${Date.now()}`)}>
          {en ? "Later" : "Luego"}
        </button>
        <button className="btn ghost" onClick={() => save("never")}>
          {en ? "No thanks" : "No, gracias"}
        </button>
      </div>
    </aside>
  );
}
