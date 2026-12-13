import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/styles/tokens.css", "utf8");

function declared(name: string): string | undefined {
  const match = new RegExp(`${name}:\\s*([^;]+);`).exec(css);
  return match?.[1]
    ?.replace(/\s+/g, " ")
    .replace(/\(\s+/g, "(")
    .replace(/,?\s+\)/g, ")")
    .trim();
}

describe("tokens.css", () => {
  it("declares the five colour tokens with their exact values", () => {
    const expected: Record<string, string> = {
      "--image-gradient":
        "linear-gradient(to bottom left, rgba(17, 16, 16, 0.678), rgba(12, 10, 22, 0.863))",
      "--imp-text-color": "#c770f0",
      "--button-bg-color": "#623686",
      "--button-hover-bg-color": "#6d20c5d7",
      "--fork-btn-hover-bg-color": "#a24dd386",
    };
    expect(Object.keys(expected)).toHaveLength(5);
    for (const [name, value] of Object.entries(expected)) {
      expect(declared(name), name).toBe(value);
    }
  });

  it("declares the tokens on :root", () => {
    expect(css).toMatch(/:root\s*\{/);
  });
});
