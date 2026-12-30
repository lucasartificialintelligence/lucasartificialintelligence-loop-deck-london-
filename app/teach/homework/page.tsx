/** QR homework sheet (30 Dec, the third 30). */
import type { Metadata } from "next";
import { Homework } from "@/components/TeacherMore3";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "QR homework sheet · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <p className="noprint">
        <a href={`/teach${course === "es" ? "?c=es" : ""}`}>{en ? "← For teachers" : "← Para profesores"}</a>
      </p>
      <h1>
        📚 {en ? "QR homework sheet" : "Hoja de deberes con QR"}
      </h1>
      <p className="lead noprint">{en ? "Pick up to five activities and print one sheet: each has a QR code, and pupils tick a day when they've done it out loud. No logins." : "Elige hasta cinco actividades e imprime una hoja: cada una tiene un QR y los alumnos marcan el día que la hacen en voz alta. Sin cuentas."}</p>
      <Homework course={course} />
    </section>
  );
}
