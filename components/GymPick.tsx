"use client";
/** Chooses the gym tool on the client (the tools use the microphone and the voice). */
import { NoisyListening, Shadow, Sprint, SpotDifference, ThreeWays } from "@/components/GymTools";

export default function GymPick({ tool, course }: { tool: string; course: "en" | "es" }) {
  if (tool === "shadow") return <Shadow course={course} />;
  if (tool === "three-ways") return <ThreeWays course={course} />;
  if (tool === "sprint") return <Sprint course={course} />;
  if (tool === "noise") return <NoisyListening course={course} />;
  if (tool === "spot") return <SpotDifference course={course} />;
  return null;
}
