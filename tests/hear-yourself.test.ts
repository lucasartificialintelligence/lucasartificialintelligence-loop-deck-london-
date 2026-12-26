import { describe, expect, it } from "vitest";
import { features } from "../lib/features";

describe("hear yourself (26 Dec, #12) stays off until the owner says yes", () => {
  it("off by default", () => expect(features({}).hearYourself).toBe(false));
  it("only an explicit setting turns it on", () => expect(features({ NEXT_PUBLIC_LOOP_DECK_HEAR_YOURSELF: "true" }).hearYourself).toBe(true));
});
