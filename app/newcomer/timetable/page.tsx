/** Mi horario · My timetable (2 Jan 2027, the thirteenth set). */
import type { Metadata } from "next";
import { Timetable } from "@/components/Thirteenth";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const metadata: Metadata = { title: "Mi horario · My timetable · Loop Deck" };

export default function Page() {
  return (
    <section className="mk" lang="es">
      <h1>🗓️ Mi horario · My timetable</h1>
      <p className="lead">Elige la asignatura de cada clase e imprímelo en los dos idiomas. · Pick each lesson's subject and print it in both languages.</p>
      <Timetable />
    </section>
  );
}
