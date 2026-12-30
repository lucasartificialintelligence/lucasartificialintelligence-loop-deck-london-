/** The owner's quality dashboard (30 Dec, the third 30 #27). Not linked for learners; noindex; built at deploy time. */
import type { Metadata } from "next";
import { drafts, parity, review } from "@/lib/quality";
import { ENGLISH_COURSE } from "@/lib/brand";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Quality dashboard · Loop Deck studio", robots: { index: false } };
export const dynamic = "force-static";

export default function Page() {
  const r = review();
  const rows = parity();
  const d = drafts();
  return (
    <section className="mk" lang="en">
      <h1>🧭 Quality dashboard</h1>
      <p className="lead">What still needs a native speaker, and where the two courses differ. Worked out from the content each time the site is deployed.</p>
      <section className="card">
        <h2>Native review of cut-and-make pieces</h2>
        <p className="mk-big">
          {r.checked}/{r.pieces} checked
        </p>
        <p>
          <a href="/studio/phrases">Open the review tool →</a>
        </p>
        <details>
          <summary className="small">{r.waiting.length} waiting</summary>
          <p className="small">{r.waiting.join(", ")}</p>
        </details>
      </section>
      <section className="card">
        <h2>Machine-drafted pages (noindex until checked)</h2>
        <table className="log">
          <tbody>
            {d.map((x) => (
              <tr key={x.page}>
                <td>
                  <a href={x.page}>{x.page}</a>
                </td>
                <td>{x.lines} lines</td>
                <td className="muted">{x.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="card">
        <h2>The two courses side by side</h2>
        <table className="log">
          <thead>
            <tr>
              <th />
              <th>Spain Spanish</th>
              <th>{ENGLISH_COURSE}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((x) => (
              <tr key={x.what}>
                <td>{x.what}</td>
                <td>{x.es}</td>
                <td>
                  {x.en} {x.en !== x.es && !x.what.startsWith("Why") && "⚠️"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="card">
        <h2>Checked automatically on every deploy</h2>
        <ul>
          <li>Every link in the hubs, tracks, playlists and lesson builder goes to a real page.</li>
          <li>Content rules: no banned names, no doses, no lines too long for their stage, the honest microphone wording.</li>
          <li>Page weight and load time on the key pages stay inside the speed budget.</li>
          <li>Accessibility (axe, WCAG AA) on every page, on desktop and phone.</li>
        </ul>
        <p>
          Voices on this device: <a href="/voices?c=es">Spain Spanish</a> · <a href="/voices">{ENGLISH_COURSE}</a>. Recorded voices: <a href="/studio/record-first">record-first studio</a>.
        </p>
      </section>
    </section>
  );
}
