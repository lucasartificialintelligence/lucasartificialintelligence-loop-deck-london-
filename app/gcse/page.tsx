import "@/styles/feat-gc.css";
import type { Metadata } from "next";
import GcsePractice from "@/components/GcsePractice";

export const metadata: Metadata = { title: "GCSE Spanish speaking & listening practice · Loop Deck" };

/** GCSE Spanish speaking and listening practice (19 Dec). The Spanish course (taught in English). */
export default function GcsePage() {
  return (
    <div className="gc-page">
      <h1>🎓 GCSE Spanish: speaking &amp; listening practice</h1>
      <p className="note">
        The four kinds of task: a role-play, reading a short text aloud then questions you haven&apos;t seen, a picture card, and listening with dictation. Foundation or
        Higher, three themes. Your teacher&apos;s own exam board wording always comes first.
      </p>
      <GcsePractice />
    </div>
  );
}
