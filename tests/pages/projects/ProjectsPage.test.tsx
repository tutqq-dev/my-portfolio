import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderAt } from "../../support/render";
import { ProjectsPage } from "../../../src/pages/projects/ProjectsPage";

describe("ProjectsPage", () => {
  it("shows the level 1 heading and the intro line", () => {
    renderAt(<ProjectsPage />, "/project");
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.textContent).toBe("My Study Projects");
    expect(h1.querySelector(".purple")?.textContent).toBe("Projects");
    expect(
      screen.getByText(
        "My company projects are private, so I can't share them here. These are projects I studied recently.",
      ),
    ).toBeInTheDocument();
  });

  it("shows four cards in order, two per row, with their GitHub links", () => {
    const { container } = renderAt(<ProjectsPage />, "/project");
    const titles = screen
      .getAllByRole("heading", { level: 2 })
      .map((h) => h.textContent);
    expect(titles).toEqual([
      "Golden Sample Services",
      "Local Backend Setup",
      "Simple Bank",
      "Portfolio",
    ]);

    const cards = Array.from(
      container.querySelectorAll<HTMLElement>(".project-card"),
    );
    expect(cards).toHaveLength(4);
    for (const card of cards) {
      expect(card.parentElement).toHaveClass("col-md-6");
    }

    const repoLinks = cards.map((card) =>
      within(card).getAllByRole("link")[0]?.getAttribute("href"),
    );
    expect(repoLinks).toEqual([
      "https://github.com/zicall/golden-sample-services",
      "https://github.com/zicall/local-backend-setup",
      "https://github.com/zicall/simple-bank",
      "https://github.com/zicall/portfolio",
    ]);
  });

  it("gives each card its cover image and says which projects are forks", () => {
    const { container } = renderAt(<ProjectsPage />, "/project");
    const cards = Array.from(
      container.querySelectorAll<HTMLElement>(".project-card"),
    );
    const [golden, local, bank, portfolio] = cards.map((card) => within(card));

    expect(
      golden!.getByRole("img", {
        name: "Cover of the Golden Sample Services project",
      }),
    ).toBeInTheDocument();
    expect(golden!.getAllByRole("link")).toHaveLength(1);

    expect(
      local!.getByText(/Fork of Backbase\/local-backend-setup\./),
    ).toBeInTheDocument();
    expect(
      bank!.getByText(/Fork of techschool\/simplebank\./),
    ).toBeInTheDocument();

    expect(
      portfolio!.getByRole("img", {
        name: "Screenshot of the Portfolio website",
      }),
    ).toBeInTheDocument();
    const portfolioLinks = portfolio!.getAllByRole("link");
    expect(
      portfolioLinks.map((a) => a.textContent?.replace(/\s+/g, " ").trim()),
    ).toEqual(["GitHub", "Demo"]);
    expect(portfolioLinks[1]).toHaveAttribute(
      "href",
      "https://tutqq.vercel.app",
    );
  });
});
