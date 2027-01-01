/** Swap roles (1 Jan, the seventh set). /swap-roles: English course (Spanish screens); ?c=es: the Spanish course. */
import type { Metadata } from "next";
import { SwapRoles } from "@/components/Drills7";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Swap roles · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>
        🔄 {en ? "Swap roles" : "Cambia de papel"}
      </h1>
      <p className="lead">{en ? "Play the other person: the waiter, the driver, the receptionist." : "Haz de la otra persona: el camarero, el conductor, la recepcionista."}</p>
      <SwapRoles course={course} />
    </section>
  );
}
