/** Trip countdown (31 Dec, the fifth set). */
import type { Metadata } from "next";
import { TripCountdown } from "@/components/More5";
import { DestinationLink } from "@/components/PackTools";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Trip countdown · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        ✈️ {en ? "Trip countdown" : "Cuenta atrás del viaje"}
      </h1>
      <p className="lead">{en ? "Tell us when you travel; get a day-by-day plan back from that date." : "Dinos cuándo viajas y te damos un plan día a día hasta esa fecha."}</p>
      <TripCountdown course={course} />
      {en && <DestinationLink />}
    </section>
  );
}
