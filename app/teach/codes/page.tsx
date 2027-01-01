/** Result codes from pupils (1 Jan, the seventh set #18). */
import type { Metadata } from "next";
import { CodeReader } from "@/components/Teacher7";
import "@/styles/feat-make.css";

export const metadata: Metadata = { title: "Result codes from pupils · Loop Deck" };

export default function Page() {
  return (
    <section className="mk" lang="en">
      <h1>🔢 Result codes from pupils</h1>
      <p className="lead">Pupils open /my-code and show you a short code for each lesson. Type them in to see the class by seat number. No camera, no server, no names.</p>
      <CodeReader />
    </section>
  );
}
