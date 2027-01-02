/** Homework by code (2 Jan 2027, the eleventh set). */
import type { Metadata } from "next";
import { HomeworkBuilder } from "@/components/Eleventh";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Homework by code · Loop Deck" };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🔑 Homework by code</h1>
      <p className="lead">Tick the activities, share the code. Pupils type it at /homework-code. No pupil data, no sign-in.</p>
      <HomeworkBuilder />
    </section>
  );
}
