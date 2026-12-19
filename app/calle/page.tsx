import type { Metadata } from "next";
import Street from "@/components/Street";
import { STREET } from "@/content/street";
import { callTurns, type CallLen } from "@/lib/call";
import type { RoleTurn } from "@/content/roleplays-types";

export const metadata: Metadata = { title: "The street · Loop Deck" };

/**
 * The street (19 Dec): walk along and talk to three drawn characters. ?c=es: «La Calle» (Spanish course); otherwise
 * the London high street (English course). Single-player, nothing recorded.
 */
export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const c = (await searchParams).c === "es" ? "es" : "en";
  const s = STREET[c];
  const plans: Record<string, Record<CallLen, RoleTurn[]>> = Object.fromEntries(s.places.map((p) => [p.play.id, { 1: callTurns(p.play), 3: p.play.turns, 5: p.play.turns }]));
  const ui = c === "es" ? "en" : "es";
  return (
    <div lang={ui}>
      <h1>🏙️ {s.name}</h1>
      <Street c={c} name={s.name} places={s.places} plans={plans} />
    </div>
  );
}
