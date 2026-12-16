"use client";
import { useEffect } from "react";

/** The offline cache (public/sw.js): lessons played once keep working on the Underground. */
export default function RegisterSW() {
  useEffect(() => {
    if ("serviceWorker" in navigator) void navigator.serviceWorker.register("/sw.js").catch(() => {});
  }, []);
  return null;
}
