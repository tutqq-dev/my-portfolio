import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ExternalButton } from "../../src/components/ExternalButton";

describe("ExternalButton", () => {
  it("renders a primary-style anchor with safe attributes and its content", () => {
    render(<ExternalButton href="https://example.com/b">Demo</ExternalButton>);
    const button = screen.getByRole("link", { name: "Demo" });
    expect(button.tagName).toBe("A");
    expect(button).toHaveAttribute("href", "https://example.com/b");
    expect(button).toHaveAttribute("target", "_blank");
    expect(button).toHaveAttribute("rel", "noopener noreferrer");
    expect(button).toHaveClass("btn", "btn-primary");
  });

  it("applies the class name and the accessible name when given", () => {
    render(
      <ExternalButton
        href="https://example.com"
        className="extra"
        ariaLabel="GitHub repository"
      >
        <span aria-hidden="true">icon</span>
      </ExternalButton>,
    );
    const button = screen.getByRole("link", { name: "GitHub repository" });
    expect(button).toHaveClass("extra");
  });
});
