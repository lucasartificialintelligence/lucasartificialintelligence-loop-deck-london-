import { describe, expect, it } from "vitest";
import { execSync } from "node:child_process";

describe("the course names live in one place (26 Dec, #46)", () => {
  it("no shown title hard-codes the English course's name outside lib/brand.ts", () => {
    const hits = execSync(`grep -rn '"[^"]*London English[^"]*"' app components lib --include=*.tsx --include=*.ts | grep -v "lib/brand.ts" | grep -v "^\\S*:[0-9]*:\\s*\\(//\\|\\*\\)" || true`).toString().trim();
    expect(hits).toBe("");
  });
});
