"use client";
/**
 * Says so when this browser isn't keeping progress (1 Jan, review #9): private mode or storage blocked. Progress lives
 * on the device, so if it can't be saved, the learner should know, not find out later.
 */
import "@/styles/feat-jan.css";
import { useEffect, useState } from "react";

export function storageWorks(ls: Pick<Storage, "setItem" | "getItem" | "removeItem"> | undefined): boolean {
  try {
    if (!ls) return false;
    ls.setItem("loopdeck.__probe", "1");
    const ok = ls.getItem("loopdeck.__probe") === "1";
    ls.removeItem("loopdeck.__probe");
    return ok;
  } catch {
    return false;
  }
}

export default function StorageCheck() {
  const [ok, setOk] = useState(true);
  useEffect(() => setOk(storageWorks(typeof localStorage === "undefined" ? undefined : localStorage)), []);
  if (ok) return null;
  return (
    <p className="storage-warn" role="status">
      ⚠️ Este navegador no está guardando tu progreso (¿modo privado?): al cerrar, se pierde. · This browser isn&apos;t saving your progress (private mode?): it&apos;s lost when you close it.
    </p>
  );
}
