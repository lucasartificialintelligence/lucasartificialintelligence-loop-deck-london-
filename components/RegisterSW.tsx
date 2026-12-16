"use client";
import { useEffect } from "react";
import { flushOutbox } from "@/lib/outbox";

/**
 * The offline cache (public/sw.js): lessons played once keep working on the Underground. Also sends anything that waited
 * for signal (lib/outbox.ts), and keeps the browser's "install" offer for the right moment (after Lesson 1).
 */
export default function RegisterSW() {
  useEffect(() => {
    if ("serviceWorker" in navigator) void navigator.serviceWorker.register("/sw.js").catch(() => {});
    void flushOutbox();
    const on = () => void flushOutbox();
    window.addEventListener("online", on);
    const keep = (e: Event) => {
      e.preventDefault();
      (window as unknown as { __installPrompt?: Event }).__installPrompt = e;
    };
    window.addEventListener("beforeinstallprompt", keep);
    return () => (window.removeEventListener("online", on), window.removeEventListener("beforeinstallprompt", keep));
  }, []);
  return null;
}
