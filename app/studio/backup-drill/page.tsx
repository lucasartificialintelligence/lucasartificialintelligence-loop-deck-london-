/** Database security check and restore drill (31 Dec, the sixth set #22): for the owner, once a term. */
import type { Metadata } from "next";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Security check and restore drill · Loop Deck", robots: { index: false } };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🛡️ Security check and restore drill</h1>
      <p className="lead">Fifteen minutes, once a term: check the database rules, then prove you can get the data back.</p>
      <section className="card">
        <h2>1 · Check the rules</h2>
        <ol>
          <li>In Supabase, open the SQL editor and run <code>supabase/checks.sql</code>.</li>
          <li>Every row should say <b>ok</b>. «RLS OFF» means anyone with the public key could read or change that table: turn row-level security on before anything else.</li>
          <li>«CHECK POLICIES» means a table has a rule you didn&apos;t expect: read it in Authentication → Policies and delete it unless you added it on purpose.</li>
          <li>Check the service key is only in Vercel&apos;s environment variables, never in the code or a browser.</li>
        </ol>
      </section>
      <section className="card">
        <h2>2 · Restore drill</h2>
        <ol>
          <li>Download a backup: Supabase → Database → Backups (or <code>pg_dump</code> with the connection string).</li>
          <li>Make a new, empty Supabase project called «restore-test».</li>
          <li>Restore the backup into it, then run <code>supabase/checks.sql</code> there too.</li>
          <li>Count rows in two tables in both projects: they should match.</li>
          <li>Delete the test project, and write the date in your notes.</li>
        </ol>
      </section>
      <p className="note">This page only guides; it doesn&apos;t connect to anything. Learners&apos; own progress lives on their devices, and they keep it safe with Backup (/backup).</p>
    </section>
  );
}
