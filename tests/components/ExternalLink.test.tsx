import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ExternalLink } from "../../src/components/ExternalLink";

describe("ExternalLink", () => {
  it("renders an anchor with the destination, content, and safe attributes", () => {
    render(
      <ExternalLink href="https://example.com/a" className="x">
        Visit
      </ExternalLink>,
    );
    const link = screen.getByRole("link", { name: "Visit" });
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href", "https://example.com/a");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(link).toHaveClass("x");
  });

  it("does not let a caller override target or rel", () => {
    render(
      // @ts-expect-error target and rel are excluded from the input type
      <ExternalLink href="https://example.com" target="_self" rel="opener">
        Link
      </ExternalLink>,
    );
    const link = screen.getByRole("link", { name: "Link" });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});
