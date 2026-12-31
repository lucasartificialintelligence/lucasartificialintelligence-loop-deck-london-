"use client";
/** Check a Loop Deck badge (31 Dec): paste it or open a check link. The server checks the signature; nothing is stored. */
import { useEffect, useState } from "react";

type Cred = { name?: string; validFrom?: string; issuer?: { name?: string }; credentialSubject?: { activityEndDate?: string; identifier?: { identityHash?: string }[]; achievement?: { name?: string; criteria?: { narrative?: string } } } };
type Res = { valid: true; credential: Cred } | { valid: false; reason: string };

export default function VerifyBadge() {
  const [jwt, setJwt] = useState("");
  const [res, setRes] = useState<Res | null>(null);
  const check = async (t: string) => {
    setRes(null);
    try {
      const r = await fetch("/api/badges/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ jwt: t.trim() }) });
      setRes((await r.json()) as Res);
    } catch {
      setRes({ valid: false, reason: "network" });
    }
  };
  useEffect(() => {
    // A check link carries the badge after the #, which never reaches the server's logs; re-check when it changes.
    const run = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (h) {
        setJwt(h);
        void check(h);
      }
    };
    run();
    window.addEventListener("hashchange", run);
    return () => window.removeEventListener("hashchange", run);
  }, []);
  const day = (s?: string) => (s ? new Date(s).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "");
  const why: Record<string, string> = {
    signature: "The signature doesn't match: the badge was changed, or wasn't made by Loop Deck.",
    issuer: "This wasn't signed with Loop Deck's key.",
    format: "That doesn't look like a Loop Deck badge. Paste the whole thing.",
    off: "Badge checking isn't switched on yet.",
    network: "Couldn't reach Loop Deck. Try again.",
  };
  return (
    <>
      <label className="verify-box">
        <b>Paste a badge (the .jwt file's contents)</b>
        <textarea rows={4} value={jwt} onChange={(e) => setJwt(e.target.value)} spellCheck={false} />
      </label>
      <button className="btn" disabled={!jwt.trim()} onClick={() => void check(jwt)}>
        Check it
      </button>
      {res &&
        (res.valid ? (
          <section className="card verify-ok" aria-live="polite">
            <h2>✅ Genuine and unchanged</h2>
            <p>
              Signed by <b>{res.credential.issuer?.name ?? "Loop Deck"}</b> on {day(res.credential.validFrom)}.
            </p>
            <p className="mk-big">{res.credential.credentialSubject?.achievement?.name ?? res.credential.name}</p>
            {res.credential.credentialSubject?.identifier?.[0]?.identityHash && (
              <p>
                Name on the badge: <b>{res.credential.credentialSubject.identifier[0].identityHash}</b> <span className="muted small">(typed by the learner; Loop Deck doesn&apos;t check identity)</span>
              </p>
            )}
            <p>Completed on {day(res.credential.credentialSubject?.activityEndDate)}.</p>
            <p className="small">{res.credential.credentialSubject?.achievement?.criteria?.narrative}</p>
          </section>
        ) : (
          <p className="card" role="alert">
            ❌ {why[res.reason] ?? why.format}
          </p>
        ))}
    </>
  );
}
