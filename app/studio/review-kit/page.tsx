/** Native review kit (31 Dec, the fourth set). */
import type { Metadata } from "next";
import { ReviewKit } from "@/components/TeacherMore4";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Native review kit · Loop Deck", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const course = (await searchParams).c === "es" ? "es" : "en";
  const en = course === "es";
  return (
    <section className="mk">
      <h1>
        🔍 {en ? "Native review kit" : "Kit de revisión nativa"}
      </h1>
      <p className="lead">{en ? "For native speakers checking Loop Deck: mark each line natural, or suggest better wording, then download your checks and send them to the owner." : "Para hablantes nativos que revisan Loop Deck: marca cada frase como natural o sugiere otra forma, y luego descarga tus revisiones y envíalas."}</p>
      <ReviewKit course={course} />
    </section>
  );
}
