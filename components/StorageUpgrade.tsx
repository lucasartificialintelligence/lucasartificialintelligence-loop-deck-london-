"use client";
/** Runs the phone's data upgrades once per visit (lib/storage-version.ts). Renders nothing. */
import { useEffect } from "react";
import { upgradeStorage } from "@/lib/storage-version";

export default function StorageUpgrade() {
  useEffect(() => void upgradeStorage(), []);
  return null;
}
