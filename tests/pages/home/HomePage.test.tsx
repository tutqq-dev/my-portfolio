import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { setReducedMotion, typewriterOptions } from "../../support/setup";
import { renderAt } from "../../support/render";
import { HomePage } from "../../../src/pages/home/HomePage";

describe("HomePage", () => {
  it("has one level 1 heading holding the three hero lines", () => {
    renderAt(<HomePage />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    const lines = Array.from(h1.children).map((el) =>
      el.textContent?.replace(/\s+/g, " ").trim(),
    );
    expect(lines).toEqual([
      "Hi There! 👋🏻",
      "I'm Trương Quang Quốc Tự",
      "You can call me Marcus",
    ]);
    expect(
      within(h1).getByRole("img", { name: "waving hand" }),
    ).toBeInTheDocument();
    expect(h1.querySelectorAll(".main-name")).toHaveLength(2);
  });

  it("has the two level 2 headings and the identifiers home and about", () => {
    const { container } = renderAt(<HomePage />);
    const h2s = screen.getAllByRole("heading", { level: 2 });
    expect(h2s.map((h) => h.textContent)).toEqual([
      "LET ME INTRODUCE MYSELF",
      "FIND ME ON",
    ]);
    expect(container.querySelector("#home")).not.toBeNull();
    expect(container.querySelector("#about")).not.toBeNull();
    expect(container.querySelector("#about .purple")?.textContent).toBe(
      "INTRODUCE",
    );
  });

  it("shows the four introduction paragraphs and the connect line", () => {
    const { container } = renderAt(<HomePage />);
    const body = container.querySelector(".home-about-body");
    const paragraphs = Array.from(body?.querySelectorAll("p") ?? []).map((p) =>
      p.textContent?.replace(/\s+/g, " ").trim(),
    );
    expect(paragraphs).toHaveLength(4);
    expect(paragraphs[0]).toContain("Backend engineer with 6+ years");
    expect(paragraphs[1]).toContain("OCB Bank");
    expect(paragraphs[2]).toContain("Java 21, Spring Boot 3, Kafka");
    expect(paragraphs[3]).toContain("AI-assisted development with Kiro");
    expect(body?.querySelectorAll("br")).toHaveLength(0);
    expect(
      screen.getByText("Feel free to", { exact: false }),
    ).toHaveTextContent("Feel free to connect with me");
  });

  it("uses the recorded image sources and alternative texts", () => {
    renderAt(<HomePage />);
    const hero = screen.getByAltText("Illustration of a developer working");
    expect(hero.getAttribute("src")).toContain("home-main");
    const avatar = screen.getByAltText("Avatar of Marcus Trương");
    expect(avatar.getAttribute("src")).toContain("avatar");
  });

  it("puts the avatar inside the tilt wrapper and shows the home social links", () => {
    const { container } = renderAt(<HomePage />);
    const avatar = screen.getByAltText("Avatar of Marcus Trương");
    expect(avatar.parentElement).not.toBeNull();
    expect(avatar.parentElement?.closest(".myAvtar")).not.toBeNull();
    expect(avatar.parentElement).not.toBe(container.querySelector(".myAvtar"));
    expect(container.querySelector(".home-about-social-links")).not.toBeNull();
  });

  it("passes the typewriter options when motion is allowed", () => {
    setReducedMotion(false);
    renderAt(<HomePage />);
    expect(screen.getByTestId("typewriter")).toBeInTheDocument();
    expect(typewriterOptions().at(-1)).toEqual({
      strings: [
        "Java Backend Engineer",
        "Digital Banking Engineer",
        "Distributed Systems Engineer",
      ],
      autoStart: true,
      loop: true,
      deleteSpeed: 50,
    });
  });

  it("shows the first title as static text under reduced motion", () => {
    setReducedMotion(true);
    renderAt(<HomePage />);
    expect(screen.queryByTestId("typewriter")).toBeNull();
    expect(typewriterOptions()).toHaveLength(0);
    expect(screen.getByText("Java Backend Engineer")).toHaveClass(
      "Typewriter__wrapper",
    );
  });
});
