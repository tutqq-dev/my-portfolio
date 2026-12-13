import { cleanup, render } from "@testing-library/react";
import * as fc from "fast-check";
import { afterEach, describe, it } from "vitest";
import { ExternalButton } from "../../src/components/ExternalButton";
import { ExternalLink } from "../../src/components/ExternalLink";

// Feature: portfolio-rebuild, Property 6: External links always open safely in a new tab
// **Validates: Requirements 3.5, 9.8**

afterEach(cleanup);

const hrefArb = fc.oneof(
  fc.webUrl(),
  fc.constantFrom("mailto:a@b.co", "/relative/path", "#anchor"),
  fc.stringMatching(/^[a-zA-Z0-9/_.:?=&#-]{1,40}$/),
);
const childrenArb = fc.stringMatching(/^[a-zA-Z0-9]{1,20}$/);

describe("Property 6: External links always open safely in a new tab", () => {
  const cases = [
    ["ExternalLink", ExternalLink],
    ["ExternalButton", ExternalButton],
  ] as const;

  for (const [name, Component] of cases) {
    it(`${name} renders one anchor with the destination, _blank, and noopener noreferrer`, () => {
      fc.assert(
        fc.property(hrefArb, childrenArb, (href, text) => {
          const { container, unmount } = render(
            <Component href={href}>{text}</Component>,
          );
          try {
            const anchors = container.querySelectorAll("a");
            const a = anchors[0];
            if (anchors.length !== 1 || !a) return false;
            return (
              a.getAttribute("href") === href &&
              a.getAttribute("target") === "_blank" &&
              a.getAttribute("rel") === "noopener noreferrer" &&
              a.textContent === text
            );
          } finally {
            unmount();
          }
        }),
        { numRuns: 100 },
      );
    });
  }
});
