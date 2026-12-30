/** Class playlist (30 Dec, the third 30). */
import type { Metadata } from "next";
import { PlaylistMaker } from "@/components/TeacherMore3";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Class playlist · Loop Deck" };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <p className="noprint">
        <a href={`/teach${course === "es" ? "?c=es" : ""}`}>{en ? "← For teachers" : "← Para profesores"}</a>
      </p>
      <h1>
        📋 {en ? "Class playlist" : "Lista para la clase"}
      </h1>
      <p className="lead noprint">{en ? "Pick up to eight activities and get one link and QR code for the class. The list lives in the link: no accounts, nothing stored." : "Elige hasta ocho actividades y consigue un enlace y un QR para la clase. La lista va en el enlace: sin cuentas, sin guardar nada."}</p>
      <PlaylistMaker course={course} />
    </section>
  );
}
