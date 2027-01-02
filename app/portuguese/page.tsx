/** A third course, as a pilot (1 Jan 2027, the ninth set #25): European Portuguese for English speakers. Noindex until a native speaker has reviewed it. */
import type { Metadata } from "next";
import { PtPilotCourse } from "@/components/Ninth2";
import { WHICH_PT } from "@/content/portuguese";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "European Portuguese starter · pilot · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🇵🇹 European Portuguese starter <span className="pill">Pilot</span></h1>
      <p className="lead">Forty everyday lines for a first trip to Portugal: hear them, say them, see how close the phone thinks you were.</p>
      <p className="note">This is a pilot: eight short units, not a full course. It hasn't been checked by a native speaker yet and it uses your phone's own voice, not recordings.</p>
      <details className="card">
        <summary>Which Portuguese is this?</summary>
        <ul>
          {WHICH_PT.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </details>
      <PtPilotCourse />
      <p className="note">
        <a href="/portuguese/talk">🗨️ Three short conversations that follow what you say →</a>
      </p>
      <p className="note">
        <a href="/portuguese/numbers">🔢 Numbers and prices →</a> · <a href="/portuguese/review">🔁 Review the lines you missed →</a> · <a href="/portuguese/listening">👂 Listening →</a>
      </p>
    </section>
  );
}
