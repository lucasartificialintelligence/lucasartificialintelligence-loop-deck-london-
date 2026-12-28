import type { Metadata } from "next";
import PhraseIndex from "@/components/PhraseIndex";
import RecentlyAdded from "@/components/RecentlyAdded";
import PhraseRequest from "@/components/PhraseRequest";
export const metadata: Metadata = {
  title: "Spanish phrasebook: how to say everyday things in Spanish · Loop Deck",
  description: "Everyday phrases in Spain Spanish, each with audio and a free lesson to practise saying it out loud.",
};
export default function Page() {
  return (
    <>
      <PhraseIndex course="es" />
      <div className="grid2 recent-row">
        <RecentlyAdded course="es" />
        <PhraseRequest ui="en" />
      </div>
    </>
  );
}
