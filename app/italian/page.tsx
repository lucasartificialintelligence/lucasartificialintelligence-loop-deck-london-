/** Italian starter, a pilot (2 Jan 2027, the thirteenth set #29): like the Portuguese pilot, on the phone's own voice. Noindex until a native speaker has checked it. */
import type { Metadata } from "next";
import { PilotCourse } from "@/components/Thirteenth";
import { IT_UNITS } from "@/content/thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Italian starter · pilot · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🇮🇹 Italian starter <span className="pill">Pilot</span></h1>
      <p className="lead">Twenty everyday lines for a first trip to Italy: hear them, say them, see how close the phone thinks you were.</p>
      <p className="note">This is a pilot: four short units, not a full course. It hasn't been checked by a native speaker yet, and it uses your phone's own Italian voice, not recordings.</p>
      <PilotCourse lang="it-IT" units={IT_UNITS} />
    </section>
  );
}
