/** Phone menus (31 Dec, the fifth set). */
import type { Metadata } from "next";
import { PhoneMenu } from "@/components/More5";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Phone menus · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        📞 {en ? "Phone menus" : "Menús telefónicos"}
      </h1>
      <p className="lead">{en ? "«Press one for…»: get through automated menus for the doctor's, the bank and deliveries, then say what you need." : "«Pulse uno para…»: supera los menús automáticos del médico, el banco y las entregas y di lo que necesitas."}</p>
      <PhoneMenu course={course} />
      <p className="note">{en ? "The 🎙️ button listens only when you tap it; Loop Deck keeps no recordings of your voice." : "El botón 🎙️ solo escucha cuando lo pulsas; Loop Deck no guarda grabaciones de tu voz."}</p>
    </section>
  );
}
