"use client";
/**
 * Spain / Medellín variant builder (1 Jan, review #43): the same line as Spain Spanish and as Paisa delivery, with a
 * local note, heard in both voices, then copied as a snippet for the content files. You write it; nothing is drafted
 * or published from here.
 */
import { useState } from "react";
import { speak } from "@/lib/audio";
import { useCountrySay } from "@/components/CountryPack";
import { PACKS, SIX_WAYS } from "@/content/countries";
import { USAGE_LABEL, type Usage } from "@/content/medellin";

export default function Page() {
  const [spain, setSpain] = useState("¿Me pone un café, por favor?");
  const [paisa, setPaisa] = useState("¿Me regalás un tinto, pues?");
  const [note, setNote] = useState("In Medellín, «¿me regalás…?» is the everyday polite request.");
  const [where, setWhere] = useState<Usage>("medellin");
  const say = useCountrySay("paisa");
  const snippet = JSON.stringify({ spain, paisa, where, note }, null, 2);
  const examples = [...PACKS.find((p) => p.id === "paisa")!.words.filter((w) => w.spain !== "—").map((w) => [w.spain, w.line] as const), ...SIX_WAYS.map((r) => [r.spain, r.by.paisa] as const)];
  return (
    <section className="mk">
      <h1>🔀 Spain / Medellín variant builder</h1>
      <p className="lead">The same scene line in Spain Spanish and in Paisa delivery, with a local note. Hear both, then copy the snippet into the content file.</p>
      <label>Spain Spanish <input lang="es" value={spain} onChange={(e) => setSpain(e.target.value)} style={{ width: "100%" }} /></label>{" "}
      <button className="linklike" onClick={() => void speak(spain, { lang: "es", voice: "a", sex: "f", flavour: "spain", rate: 0.92, signal: new AbortController().signal }).catch(() => {})}>🔊 Spain voice</button>
      <label>Paisa delivery <input lang="es" value={paisa} onChange={(e) => setPaisa(e.target.value)} style={{ width: "100%" }} /></label>{" "}
      <button className="linklike" onClick={() => void say(paisa)}>🔊 Colombian voice</button>
      <label>
        Where you hear it{" "}
        <select value={where} onChange={(e) => setWhere(e.target.value as Usage)}>
          {(Object.keys(USAGE_LABEL) as Usage[]).map((k) => <option key={k} value={k}>{USAGE_LABEL[k]}</option>)}
        </select>
      </label>
      <label>Local note <input value={note} onChange={(e) => setNote(e.target.value)} style={{ width: "100%" }} /></label>
      <pre className="card small">{snippet}</pre>
      <button className="btn" onClick={() => void navigator.clipboard?.writeText(snippet)}>Copy snippet</button>
      <h2>Pairs already in the packs</h2>
      <table className="log"><tbody lang="es">{examples.map(([a, b]) => <tr key={a + b}><td>{a}</td><td>{b}</td><td><button className="linklike small" onClick={() => (setSpain(a), setPaisa(b))}>Use</button></td></tr>)}</tbody></table>
      <p className="note">Check every Paisa line with a speaker from Medellín before it goes into a lesson.</p>
    </section>
  );
}
