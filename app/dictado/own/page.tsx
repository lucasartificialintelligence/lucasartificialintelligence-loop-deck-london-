"use client";
/** The teacher's own dictation (19 Dec): the lines a teacher typed into class work, heard and written like any dictation. */
import { useEffect, useState } from "react";
import Dictation from "@/components/Dictation";
import { decodeWork, ownKey, type Work } from "@/lib/class-work";

export default function OwnDictation() {
  const [w, setW] = useState<Work | null | undefined>(undefined);
  useEffect(() => setW(decodeWork(new URLSearchParams(location.search).get("w") ?? "")), []);
  if (w === undefined) return null;
  if (!w?.d?.length) return <p className="flag">This class link doesn't work. / Este enlace de clase no funciona.</p>;
  const ui = w.c === "es" ? "en" : "es";
  return (
    <div lang={ui}>
      <p className="note">
        <a href="javascript:history.back()">← {ui === "es" ? "Volver a la tarea" : "Back to your work"}</a>
      </p>
      <h1>{ui === "es" ? "✍️ Dictado de tu profesor" : "✍️ Your teacher's dictation"}</h1>
      <Dictation id={ownKey(w)} lang={w.c} ui={ui} lines={w.d} />
    </div>
  );
}
