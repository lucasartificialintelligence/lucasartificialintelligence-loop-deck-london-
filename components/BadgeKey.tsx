"use client";
/**
 * Make the badge signing key in the owner's own browser (31 Dec). The key is made here with the browser's own crypto
 * and shown once; it's never sent to Loop Deck or anywhere else. The owner pastes it into Vercel as BADGE_SIGNING_KEY.
 */
import { useState } from "react";

export default function BadgeKey() {
  const [key, setKey] = useState("");
  const [err, setErr] = useState("");
  const make = async () => {
    setErr("");
    try {
      const pair = (await crypto.subtle.generateKey({ name: "Ed25519" }, true, ["sign", "verify"])) as CryptoKeyPair;
      const der = new Uint8Array(await crypto.subtle.exportKey("pkcs8", pair.privateKey));
      setKey(btoa(String.fromCharCode(...der)));
    } catch {
      setErr("This browser can't make this kind of key. Try an up-to-date Chrome, Edge, Safari or Firefox.");
    }
  };
  return (
    <>
      <ol>
        <li>Press the button. A new key appears below. It&apos;s made in this browser and isn&apos;t sent anywhere.</li>
        <li>Copy it. In Vercel, open the project → Settings → Environment Variables. Add BADGE_SIGNING_KEY with the key as its value, for Production.</li>
        <li>Redeploy. Learners then see &quot;Make it checkable online&quot; on their badges.</li>
        <li>Keep the key secret: anyone who has it could sign Loop Deck badges. Don&apos;t paste it into chats, email or the code.</li>
      </ol>
      <button className="btn" onClick={() => void make()}>
        🔑 Make a new key
      </button>
      {err && <p role="alert">{err}</p>}
      {key && (
        <div className="card">
          <label className="verify-box">
            <b>Your new key (shown once)</b>
            <textarea readOnly rows={3} value={key} spellCheck={false} onFocus={(e) => e.target.select()} />
          </label>
          <button className="btn ghost small" onClick={() => void navigator.clipboard?.writeText(key)}>
            📋 Copy
          </button>
          <p className="small muted">If you replace the key later, badges signed with the old one will stop checking as valid.</p>
        </div>
      )}
    </>
  );
}
