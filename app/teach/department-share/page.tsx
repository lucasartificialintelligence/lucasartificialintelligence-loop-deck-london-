/** Department sharing (31 Dec, the sixth set #15): plans by file or link, no accounts. */
import type { Metadata } from "next";
import { DeptShare } from "@/components/TeacherMore6";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Share with your department · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🏫 Share with your department · Compartir con el departamento</h1>
      <p className="lead">Several teachers, one set of plans: send your playlists, schemes, homework and cover plans to colleagues as a file or a link, and add theirs.</p>
      <DeptShare />
      <p><a href="/teach/department">The head of department pack →</a></p>
    </section>
  );
}
