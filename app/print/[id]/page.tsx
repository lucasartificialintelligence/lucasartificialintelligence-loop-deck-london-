/** Printable sheet (26 Dec, #36). */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import { LESSONS, lesson } from "@/content/classroom";
import PrintSheet from "@/components/PrintSheet";

export function generateStaticParams() {
  return LESSONS.map((l) => ({ id: l.id }));
}
export const metadata: Metadata = { title: "Printable sheet · Loop Deck", robots: { index: false } };

export default async function PrintPage({ params }: { params: Promise<{ id: string }> }) {
  const l = lesson((await params).id);
  if (!l) notFound();
  return (
    <>
      <PrintSheet l={l} />
      <Script id="print-btn" strategy="afterInteractive">{`document.querySelector('[data-print]')?.addEventListener('click',()=>window.print())`}</Script>
    </>
  );
}
