/**
 * The schools paperwork pack (31 Dec, the sixth set #23): drafts of a data-protection impact assessment, a privacy
 * notice and an accessibility statement, describing what Loop Deck actually does. Drafts for the owner and the
 * school's data protection officer to check: not legal advice, and no claims about the law.
 */
import type { Metadata } from "next";
import PrintNow from "@/components/PrintNow";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Paperwork for schools (drafts) · Loop Deck", robots: { index: false } };

const FACTS = [
  "Pupils use Loop Deck without accounts, by seat code or with no code at all. Accounts are for adults (18+).",
  "No pupil names are asked for or stored. Teachers cold call by seat number.",
  "Pupils' voices are checked by the browser's own speech recognition when the pupil taps 🎙️. Loop Deck keeps no recordings of pupils' voices and sends no pupil audio to its server. Depending on the browser, its speech service may process the audio.",
  "Pupils' work and scores stay on the device they use. Nothing a pupil does is sent to AI.",
  "Seat codes have no AI credits and no paid features.",
  "No camera or video is used.",
  "Optional page counts, when switched on, record only the page and the day: no id, no cookie, no IP address.",
  "Safeguarding concerns are never stored in Loop Deck: follow the school's own safeguarding procedure.",
];

export default function Page() {
  return (
    <section className="mk" lang="en">
      <div className="noprint">
        <h1>📄 Paperwork for schools (drafts)</h1>
        <p className="lead">Three drafts a school usually asks for. They describe what Loop Deck does; the school&apos;s data protection officer decides what the law needs. Fill in the [brackets].</p>
        <PrintNow label="Print or save as PDF" />
      </div>
      <div className="unit-page">
        <h2>1 · Data-protection impact assessment (draft)</h2>
        <p><b>School:</b> [name] · <b>Completed by:</b> [name, role] · <b>Date:</b> [date] · <b>Reviewed by the DPO:</b> [name, date]</p>
        <h3>What the tool is for</h3>
        <p>Spoken practice in modern foreign languages in lessons and for homework.</p>
        <h3>What happens to data</h3>
        <ul>{FACTS.map((f) => <li key={f}>{f}</li>)}</ul>
        <h3>Risks the school has considered</h3>
        <table className="log">
          <thead><tr><th>Risk</th><th>What reduces it</th><th>Left over (low / medium / high)</th></tr></thead>
          <tbody>
            <tr><td>A pupil types personal details into a free-text box</td><td>Teachers tell pupils not to; free text stays on the device</td><td>[ ]</td></tr>
            <tr><td>The browser&apos;s speech service processes a pupil&apos;s voice</td><td>Only when the pupil taps 🎙️; speaking checks can be skipped; the school chooses the browser</td><td>[ ]</td></tr>
            <tr><td>Shared devices show the previous pupil&apos;s progress</td><td>«My data» page clears this device in one tap</td><td>[ ]</td></tr>
          </tbody>
        </table>
        <p><b>Decision:</b> [go ahead / go ahead with changes / don&apos;t use] · <b>Review date:</b> [date]</p>
      </div>
      <div className="unit-page">
        <h2>2 · Privacy notice for parents and pupils (draft)</h2>
        <p>[School] uses Loop Deck for speaking practice in languages. Here is what that means for your child:</p>
        <ul>{FACTS.slice(0, 6).map((f) => <li key={f}>{f}</li>)}</ul>
        <p>Questions: [the school&apos;s contact]. More about Loop Deck&apos;s privacy: /privacidad and /my-data.</p>
      </div>
      <div className="unit-page">
        <h2>3 · Accessibility statement (draft)</h2>
        <p>Loop Deck aims to be usable by as many pupils as possible. Pupils can:</p>
        <ul>
          <li>turn on easy-read text, a tinted page, bigger buttons, calm motion and higher contrast (/accessibility);</li>
          <li>use every page with a keyboard, with a «skip to content» link and visible focus;</li>
          <li>use a text-only lesson view that works well with screen readers (/lesson-text);</li>
          <li>practise without speaking: every spoken check can be skipped.</li>
        </ul>
        <p>Known gaps: [list, from the school&apos;s own testing]. To report a problem: [contact]. Last reviewed: [date].</p>
      </div>
    </section>
  );
}
