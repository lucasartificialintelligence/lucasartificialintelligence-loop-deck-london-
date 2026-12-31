/**
 * Native review and recording kit for the country packs (31 Dec, language packs #1–2, #38): for the owner. Each pack's
 * every line, with a checklist for a reviewer from that country and the file names for two speakers (woman, man).
 * Approving a pack is one line in content/pack-tools.ts (PACK_REVIEWED); recordings go in public/audio/packs and
 * their slugs in RECORDED.
 */
import type { Metadata } from "next";
import { PACKS, inName } from "@/content/countries";
import { PACK_REVIEWED, RECORDED, packLines, slug } from "@/content/pack-tools";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Country packs: review and recording kit · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🎙️ Country packs: review and recording kit</h1>
      <p className="lead">Send each pack to a speaker from that country. When they've checked it, add them to <code>PACK_REVIEWED</code> (with their permission to be credited): the pack loses its pilot label and noindex. For recordings, ask one woman and one man to read every line; save each as <code>public/audio/packs/&lt;country&gt;/&lt;f|m&gt;/&lt;file&gt;.mp3</code> and list the files in <code>RECORDED</code>. Get written consent from each speaker for their voice to be used.</p>
      <h2>Reviewer checklist</h2>
      <ol className="pack-list">
        <li>Would people from your country say each line like this? Mark anything odd.</li>
        <li>Are the accent notes fair, and not a caricature?</li>
        <li>Is any word rude, dated or only used in one region?</li>
        <li>Are the slang labels (mild, casual, very casual) right?</li>
        <li>Are the culture notes accurate and respectful?</li>
      </ol>
      {PACKS.map((p) => {
        const lines = packLines(p);
        const r = PACK_REVIEWED[p.id];
        const rec = RECORDED[p.id];
        return (
          <details key={p.id} className="card">
            <summary>
              <b>{p.flag} {inName(p)}</b> · {lines.length} lines · {r ? `reviewed by ${r.by}, ${r.date}` : "not reviewed yet"} · {rec ? `${rec.f.length} + ${rec.m.length} recordings` : "no recordings yet"}
            </summary>
            <table className="log">
              <thead><tr><th>Line</th><th>File</th></tr></thead>
              <tbody>
                {lines.map((l) => (
                  <tr key={l}><td lang="es">{l}</td><td><code>{slug(l)}.mp3</code></td></tr>
                ))}
              </tbody>
            </table>
          </details>
        );
      })}
    </section>
  );
}
