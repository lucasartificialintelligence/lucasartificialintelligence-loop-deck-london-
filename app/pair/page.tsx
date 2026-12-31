/** Pair mode (31 Dec, #10): two phones, one scene, one side each. No server, no accounts, nothing connects. */
import type { Metadata } from "next";
import { PairMode } from "@/components/More5";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Pair mode: two phones, one scene · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string; s?: string; r?: string }> }) {
  const sp = await searchParams;
  const course = sp.c === "es" ? "es" : "en";
  const en = course === "es";
  const role = sp.r === "A" || sp.r === "B" ? sp.r : "";
  return (
    <section className="mk">
      <h1>👥 {en ? "Pair mode: two phones, one scene" : "Modo pareja: dos móviles, una escena"}</h1>
      <PairMode course={course} scene={sp.s ?? ""} role={role} />
    </section>
  );
}
