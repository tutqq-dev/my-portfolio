import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const SHEETS = [
  "about",
  "base",
  "home",
  "navigation",
  "projects",
  "resume",
  "tokens",
];

function read(name: string): string {
  return readFileSync(`src/styles/${name}.css`, "utf8").replace(
    /\/\*[\s\S]*?\*\//g,
    "",
  );
}

describe("stylesheets", () => {
  it("uses max-width: 767px as the only width query", () => {
    for (const name of SHEETS) {
      const css = read(name);
      expect(css, `${name}.css has no min-width or range query`).not.toMatch(
        /@media[^{]*(min-width|min-device-width|max-device-width|width\s*[<>]=?)/,
      );
      for (const match of css.matchAll(/@media([^{]*)\{/g)) {
        const query = (match[1] ?? "").replace(/\s+/g, " ").trim();
        if (/width/.test(query)) {
          expect(query, `${name}.css`).toBe("(max-width: 767px)");
        }
      }
      expect(css, `${name}.css container queries`).not.toMatch(/@container/);
    }
  });

  it("never removes the focus outline or the focus shadow", () => {
    for (const name of SHEETS) {
      const css = read(name);
      for (const rule of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
        const selector = (rule[1] ?? "").trim();
        const body = rule[2] ?? "";
        if (!/:focus/.test(selector)) continue;
        expect(
          body,
          `${name}.css: ${selector} removes the outline`,
        ).not.toMatch(/outline(-style|-width)?\s*:\s*(none|0)\b/);
        expect(body, `${name}.css: ${selector} removes the shadow`).not.toMatch(
          /box-shadow\s*:\s*(none|0\s*;?\s*$)/,
        );
      }
      expect(css, `${name}.css`).not.toMatch(/outline\s*:\s*(none|0)\s*[;}]/);
    }
  });
});
