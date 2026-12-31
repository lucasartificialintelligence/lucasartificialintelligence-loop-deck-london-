/** Check a Loop Deck completion badge (31 Dec). For employers, schools and anyone a learner shares a badge with. */
import type { Metadata } from "next";
import VerifyBadge from "@/components/VerifyBadge";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Check a Loop Deck badge", description: "Check that a Loop Deck completion badge is genuine and unchanged." };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>✅ Check a Loop Deck badge</h1>
      <p className="lead">See whether a completion badge was really issued by Loop Deck and hasn&apos;t been changed. Open a check link, or paste the badge below.</p>
      <VerifyBadge />
      <section className="card">
        <h2>What a valid badge does and doesn&apos;t mean</h2>
        <ul>
          <li>It means Loop Deck signed it and nobody has changed it since.</li>
          <li>It shows something the learner completed in Loop Deck, recorded on their own device. Loop Deck didn&apos;t supervise it or check who they are.</li>
          <li>It isn&apos;t a certificate, a qualification or an official CEFR level. For those, the learner takes a recognised exam.</li>
        </ul>
        <p className="small">
          Badges follow the Open Badges 3.0 standard, so other badge checkers can verify them using Loop Deck&apos;s public key at <a href="/api/badges/issuer">/api/badges/issuer</a>. <a href="/exams">Official exams →</a>
        </p>
      </section>
    </section>
  );
}
