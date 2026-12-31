/** Latin American Spanish as a track (31 Dec, the sixth set #11): the country packs in a course order. */
import type { Metadata } from "next";
import { LatamTrack } from "@/components/More6";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Latin American Spanish: the track · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <p><a href="/spanish-world">← Spanish around the world</a></p>
      <h1>🌎 Latin American Spanish: the track</h1>
      <p className="lead">Ten units in order, built from the country packs, for learners who want Latin American Spanish as their main Spanish. Do it alongside the first stages of the course, which teach the grammar everyone shares.</p>
      <LatamTrack />
      <p className="note">Pilot: the packs are still to be checked by speakers from each country.</p>
    </section>
  );
}
