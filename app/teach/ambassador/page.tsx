/** Teacher ambassadors (31 Dec, the sixth set #29): a link, an email and a poster for colleagues. */
import type { Metadata } from "next";
import { Ambassador } from "@/components/TeacherMore6";
import PrintNow from "@/components/PrintNow";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Recommend Loop Deck · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🤝 Recommend Loop Deck · Recomienda Loop Deck</h1>
      <p className="lead">If Loop Deck helps your classes, here&apos;s a simple way to tell colleagues: your own link, an email to send and a poster to print.</p>
      <Ambassador />
      <PrintNow label="Print the poster" />
    </section>
  );
}
