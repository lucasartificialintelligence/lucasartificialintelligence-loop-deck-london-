"use client";
/**
 * Move to a new phone (26 Dec, late, Gemini): one button to save everything to a .loopdeck file, one to open it on the
 * other phone. Optional passphrase. No account, nothing on a server. In the screen's language (both courses).
 */
import { useState } from "react";
import { downloadBackup, openBackup, type OpenResult } from "@/lib/backup-io";

export const BACKUP_NOTE: Record<"en" | "es", Record<OpenResult, string>> = {
  es: { ok: "Progreso recuperado.", "needs-pass": "Esta copia tiene contraseña: escríbela arriba y vuelve a abrirla.", newer: "Esta copia la hizo una versión más nueva de Loop Deck. Recarga la página y vuelve a abrirla.", not: "Ese archivo no es una copia de Loop Deck.", unreadable: "No se pudo leer el archivo." },
  en: { ok: "Progress brought back.", "needs-pass": "This copy has a passphrase: type it above and open it again.", newer: "This copy was made by a newer Loop Deck. Reload the page and open it again.", not: "That file isn't a Loop Deck copy.", unreadable: "The file couldn't be read." },
};

export default function BackupBox({ ui }: { ui: "en" | "es" }) {
  const [pass, setPass] = useState("");
  const [note, setNote] = useState("");
  const en = ui === "en";
  return (
    <section className="card" lang={ui}>
      <h2>{en ? "💾 Save everything to a file" : "💾 Guarda todo en un archivo"}</h2>
      <p className="note">
        {en
          ? "Your scores, review queue, traps, starred phrases and settings, for both courses, in one .loopdeck file. Send it to yourself, open it on the new phone on this page, and nothing is lost. It's made on this phone; no account, nothing goes to a server."
          : "Tus puntuaciones, tu repaso, tus trampas, tus frases guardadas y tus ajustes, de los dos cursos, en un archivo .loopdeck. Envíatelo, ábrelo en el móvil nuevo en esta página, y no pierdes nada. Se hace en este móvil; sin cuenta, nada va a un servidor."}
      </p>
      <label className="row">
        <span>{en ? "Passphrase (optional)" : "Contraseña (opcional)"}</span>
        <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder={en ? "To lock the copy" : "Para cifrar la copia"} autoComplete="new-password" />
      </label>
      <p className="note">{en ? "With a passphrase the file is locked on this phone before it's saved. Forget it and the copy can't be opened: nobody, not even Loop Deck, can get it back." : "Con contraseña, el archivo se cifra en este móvil antes de guardarse. Si la olvidas, la copia no se puede abrir: nadie, ni siquiera Loop Deck, puede recuperarla."}</p>
      <div className="row">
        <button className="btn" onClick={() => void downloadBackup(pass).then(() => setNote(en ? "Copy saved. Open it on the new phone, on this same page." : "Copia descargada. Ábrela en el móvil nuevo, en esta misma página."))}>
          {en ? "⬇️ Save a copy" : "⬇️ Descargar una copia"}
        </button>
        <label className="btn ghost">
          {en ? "⬆️ Open a copy" : "⬆️ Abrir una copia"}
          <input type="file" accept=".loopdeck,application/json" hidden onChange={(e) => e.target.files?.[0] && void openBackup(e.target.files[0], pass).then((r) => setNote(BACKUP_NOTE[ui][r]))} />
        </label>
      </div>
      {note && (
        <p className="note" role="status">
          {note}
        </p>
      )}
    </section>
  );
}
