import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { socialLinks } from "../../src/data/socialLinks";
import { SocialLinks } from "../../src/components/SocialLinks";

describe("SocialLinks", () => {
  it("renders three links in order with network names", () => {
    render(<SocialLinks />);
    const links = within(screen.getByRole("list")).getAllByRole("link");
    expect(links.map((l) => l.getAttribute("aria-label"))).toEqual([
      "GitHub",
      "Facebook",
      "LinkedIn",
    ]);
    links.forEach((link, i) => {
      expect(link).toHaveAttribute("href", socialLinks[i]?.url);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      expect(link).toHaveClass("home-social-icons");
    });
  });
});
