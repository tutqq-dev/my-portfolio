import { cleanup, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "../../src/App";
import { ROUTES } from "../../src/routes";
import { expectNoAxeViolations } from "../support/axe";
import { renderAt } from "../support/render";

const ARIA_REFERENCE_ATTRIBUTES = [
  "aria-controls",
  "aria-labelledby",
  "aria-describedby",
  "aria-owns",
  "aria-activedescendant",
  "aria-details",
  "aria-errormessage",
  "aria-flowto",
];

const ADDRESSES = [ROUTES.home, ROUTES.about, ROUTES.projects, ROUTES.resume];

/** Renders App at `address` and waits until the Page's level 1 heading is present. */
async function renderPage(address: string) {
  const view = renderAt(<App />, address);
  await screen.findByRole("heading", { level: 1 });
  return view;
}

beforeEach(() => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => undefined);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe.each(ADDRESSES)("page at %s", (address) => {
  it("has exactly one level 1 heading", async () => {
    const { container } = await renderPage(address);
    expect(
      container.querySelectorAll("h1, [role='heading'][aria-level='1']"),
    ).toHaveLength(1);
  });

  it("gives every image a non-empty alternative text", async () => {
    const { container } = await renderPage(address);
    for (const img of container.querySelectorAll("img")) {
      expect(img.getAttribute("alt")?.trim(), img.outerHTML).toBeTruthy();
    }
    for (const img of container.querySelectorAll("[role='img']")) {
      if (img.closest("[aria-hidden='true']")) continue; // decorative icon
      expect(
        img.getAttribute("aria-label")?.trim(),
        img.outerHTML,
      ).toBeTruthy();
    }
  });

  it("resolves every ARIA reference to an element in the page", async () => {
    const { container } = await renderPage(address);
    for (const attribute of ARIA_REFERENCE_ATTRIBUTES) {
      for (const element of container.querySelectorAll(`[${attribute}]`)) {
        const ids = (element.getAttribute(attribute) ?? "")
          .split(/\s+/)
          .filter(Boolean);
        expect(
          ids.length,
          `${attribute} on ${element.outerHTML}`,
        ).toBeGreaterThan(0);
        for (const id of ids) {
          expect(
            container.ownerDocument.getElementById(id),
            `${attribute}="${id}"`,
          ).not.toBeNull();
        }
      }
    }
  });

  it('gives every target="_blank" element rel="noopener noreferrer"', async () => {
    const { container } = await renderPage(address);
    for (const element of container.querySelectorAll('[target="_blank"]')) {
      expect(element.getAttribute("rel"), element.outerHTML).toBe(
        "noopener noreferrer",
      );
    }
  });

  it("gives every content image width and height, or places it in a card", async () => {
    const { container } = await renderPage(address);
    for (const img of container.querySelectorAll("img")) {
      const sized = img.hasAttribute("width") && img.hasAttribute("height");
      expect(sized || img.closest(".card") !== null, img.outerHTML).toBe(true);
    }
  });

  it("has zero axe-core violations", async () => {
    const { container } = await renderPage(address);
    await expectNoAxeViolations(container);
  });
});
