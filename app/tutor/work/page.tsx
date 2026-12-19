import type { Metadata } from "next";
import ClassWorkBuilder from "@/components/ClassWorkBuilder";
import { classCalls } from "@/lib/class-calls";

export const metadata: Metadata = { title: "Class work · Loop Deck", robots: { index: false } };

/** Teacher mode (19 Dec): set calls as class work, and read the pupils' result codes. Nothing goes to a server. */
export default function Page() {
  return <ClassWorkBuilder calls={classCalls()} />;
}
