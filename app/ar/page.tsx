/** Pilot: London English for speakers of another language (30 Dec, second 30 #25). Noindex until native review. */
import type { Metadata } from "next";
import { PILOTS } from "@/content/pilots";
import PilotPage from "@/components/PilotPage";
import "@/styles/feat-make.css";

const p = PILOTS.find((x) => x.code === "ar")!;
export const metadata: Metadata = { title: `${p.title} · Loop Deck`, robots: { index: false } };

export default function Page() {
  return <PilotPage code="ar" />;
}
