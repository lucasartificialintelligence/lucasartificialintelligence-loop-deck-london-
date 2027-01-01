/** Printable word cards for one subject (1 Jan 2027): both key stages, both languages, for the pupil's desk. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SUBJECTS, subject } from "@/content/subjects";
import PrintButton from "@/components/PrintButton";
import "@/styles/feat-make.css";
import "@/styles/feat-ninth.css";

export const generateStaticParams = () => SUBJECTS.map((s) => ({ id: s.id }));
export const metadata: Metadata = { title: "Word cards · Loop Deck" };

export default async function Page({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ c?: string }> }) {
  const { id } = await params;
  const s = subject(id);
  if (!s) notFound();
  const en = (await searchParams).c === "es";
  const topics = [...s.ks3.map((t) => ({ ks: "KS3", t })), ...s.ks4.map((t) => ({ ks: "KS4", t }))];
  return (
    <section className="mk" lang={en ? "en" : "es"}>
      <h1>
        {s.icon} {s.title[1]} · {s.title[0]}
      </h1>
      <p className="no-print">
        <PrintButton label={en ? "Print the cards" : "Imprimir las tarjetas"} />
      </p>
      <div className="term-cards">
        {topics.map(({ ks, t }) => (
          <section key={t.id} className="card term-card">
            <h2>
              {ks} · {en ? t.title[1] : t.title[0]}
            </h2>
            <table className="log">
              <tbody>
                {t.words.map(([es, enw]) => (
                  <tr key={enw}>
                    <td lang="en">{enw}</td>
                    <td lang="es">{es}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}
      </div>
    </section>
  );
}
