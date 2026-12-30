"use client";
export default function PrintNow({ label }: { label: string }) {
  return (
    <button className="btn" onClick={() => print()}>
      🖨️ {label}
    </button>
  );
}
