import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { site } from "../../src/config/site";
import { renderAt } from "../support/render";
import { NavigationBar } from "../../src/components/NavigationBar";

const toggle = () => screen.getByRole("button", { name: "Toggle navigation" });

describe("NavigationBar", () => {
  it("shows the brand as a link to the home page", () => {
    renderAt(<NavigationBar />);
    const brand = screen.getByRole("link", { name: "Marcus" });
    expect(brand).toHaveAttribute("href", "/");
  });

  it("lists five entries in order with their destinations", () => {
    renderAt(<NavigationBar />);
    const region = document.getElementById(
      "responsive-navbar-nav",
    ) as HTMLElement;
    const links = within(region)
      .getAllByRole("link")
      .filter((a) => !a.classList.contains("fork-btn-inner"));
    expect(links.map((a) => a.textContent?.trim())).toEqual([
      "Home",
      "About",
      "Projects",
      "Resume",
      "Blogs",
    ]);
    expect(links.map((a) => a.getAttribute("href"))).toEqual([
      "/",
      "/about",
      "/project",
      "/resume",
      site.blogUrl,
    ]);
    expect(links[4]).toHaveAttribute("target", "_blank");
    expect(links[4]).toHaveAttribute("rel", "noopener noreferrer");
  });

  it.each([
    ["/", "Home"],
    ["/about", "About"],
    ["/project", "Projects"],
    ["/resume", "Resume"],
    ["/resume/", "Resume"],
  ])("marks only the entry of the open page at %s", (address, label) => {
    renderAt(<NavigationBar />, address);
    const region = document.getElementById(
      "responsive-navbar-nav",
    ) as HTMLElement;
    const current = within(region)
      .getAllByRole("link")
      .filter((a) => a.getAttribute("aria-current") === "page");
    expect(current.map((a) => a.textContent?.trim())).toEqual([label]);
    expect(current[0]).toHaveClass("nav-link");
    expect(current[0]).not.toHaveClass("active");
  });

  it("shows the repository button with its accessible name", () => {
    renderAt(<NavigationBar />);
    const button = screen.getByRole("link", { name: "GitHub repository" });
    expect(button).toHaveAttribute("href", site.repositoryUrl);
    expect(button).toHaveAttribute("target", "_blank");
    expect(button).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("controls the collapse region and switches expanded state", () => {
    renderAt(<NavigationBar />);
    expect(document.getElementById("responsive-navbar-nav")).not.toBeNull();
    expect(toggle()).toHaveAttribute("aria-controls", "responsive-navbar-nav");
    expect(toggle()).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggle());
    expect(toggle()).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(toggle());
    expect(toggle()).toHaveAttribute("aria-expanded", "false");
  });

  it.each(["Home", "About", "Projects", "Resume"])(
    "collapses the menu when the %s link is selected",
    (label) => {
      renderAt(<NavigationBar />);
      fireEvent.click(toggle());
      expect(toggle()).toHaveAttribute("aria-expanded", "true");
      fireEvent.click(screen.getByRole("link", { name: label }));
      expect(toggle()).toHaveAttribute("aria-expanded", "false");
    },
  );

  it("collapses the menu when the brand is selected", () => {
    renderAt(<NavigationBar />, "/about");
    fireEvent.click(toggle());
    fireEvent.click(screen.getByRole("link", { name: "Marcus" }));
    expect(toggle()).toHaveAttribute("aria-expanded", "false");
  });

  it("applies the sticky class from the scroll offset", () => {
    Object.defineProperty(window, "scrollY", {
      value: 25,
      configurable: true,
      writable: true,
    });
    try {
      renderAt(<NavigationBar />);
      expect(screen.getByRole("navigation")).toHaveClass("sticky");
    } finally {
      Object.defineProperty(window, "scrollY", {
        value: 0,
        configurable: true,
        writable: true,
      });
    }
  });
});
