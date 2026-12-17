"use client";
/** Print, or save as PDF from the print dialog. */
export default function PrintButton({ label }: { label: string }) {
  return (
    <button className="btn" onClick={() => window.print()}>
      {label}
    </button>
  );
}
