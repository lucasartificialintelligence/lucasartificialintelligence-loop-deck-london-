"use client";
/** «Save for the Tube» for Spanish lessons (26 Dec, #23: it was English-only). The page is kept for use with no signal. */
import { useEffect, useState } from "react";
import { isSavedOffline, saveForOffline } from "@/lib/offline";

export default function SaveOffline({ lessonId, href }: { lessonId: string; href: string }) {
  const [st, setSt] = useState<"" | "saving" | "saved" | "failed">("");
  useEffect(() => setSt(isSavedOffline(lessonId) ? "saved" : ""), [lessonId]);
  return (
    <button
      type="button"
      className="btn ghost small"
      disabled={st === "saving" || st === "saved"}
      onClick={async () => {
        setSt("saving");
        setSt((await saveForOffline(lessonId, [], undefined, [href])) ? "saved" : "failed");
      }}
    >
      {st === "saved" ? "✓ Ready for the Tube (no signal needed)" : st === "saving" ? "Saving…" : st === "failed" ? "Couldn't save: try again with signal" : "🚇 Save for the Tube"}
    </button>
  );
}
