import type { Metadata } from "next";
import ClassWork from "@/components/ClassWork";
import { classCalls } from "@/lib/class-calls";

export const metadata: Metadata = { title: "Class work · Loop Deck", robots: { index: false } };

/** A pupil's class work (19 Dec): the calls the teacher set, your number in class, and the code to send back. */
export default function Page() {
  return <ClassWork calls={classCalls()} />;
}
