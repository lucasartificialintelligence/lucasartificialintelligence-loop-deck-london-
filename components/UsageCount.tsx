"use client";
/** Counts a page view when usage counts are switched on (26 Dec, #49). Off by default; see lib/usage.ts. */
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { pageOf, usageOn } from "@/lib/usage";
import { loadEntitlement } from "@/lib/entitlements";

export default function UsageCount() {
  const path = usePathname();
  useEffect(() => {
    if (!usageOn() || loadEntitlement()?.kind === "student_voucher") return;
    try {
      navigator.sendBeacon?.("/api/usage", JSON.stringify({ page: pageOf(location.pathname, location.search) }));
      // 31 Dec, the sixth set #29: a visit from a teacher's ambassador link counts as a number for that random code.
      const ref = new URLSearchParams(location.search).get("ref");
      if (ref && /^[a-z2-9]{4}$/.test(ref)) navigator.sendBeacon?.("/api/usage", JSON.stringify({ page: `/ref/${ref}` }));
    } catch {
      /* nothing */
    }
  }, [path]);
  return null;
}
