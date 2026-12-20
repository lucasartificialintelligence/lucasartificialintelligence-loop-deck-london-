"use client";
/**
 * The test and the speaking practice as two tabs (20 Dec, the review: "give them a crisp tab switch so people don't
 * lose their place"). #talk in the address opens the speaking tab.
 */
import { useEffect, useState, type ReactNode } from "react";

export default function CitizenTabs({ labels, test, talk }: { labels: [string, string]; test: ReactNode; talk: ReactNode }) {
  const [tab, setTab] = useState<0 | 1>(0);
  useEffect(() => {
    if (location.hash === "#talk") setTab(1);
  }, []);
  return (
    <>
      <div className="civ-tabs" role="tablist">
        {labels.map((l, k) => (
          <button key={l} role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => (setTab(k as 0 | 1), history.replaceState(null, "", k ? "#talk" : "#test"))}>
            {l}
          </button>
        ))}
      </div>
      <div role="tabpanel">{tab === 0 ? test : talk}</div>
    </>
  );
}
