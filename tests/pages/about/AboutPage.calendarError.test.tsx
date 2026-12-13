import { screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { renderAt } from "../../support/render";
import { AboutPage } from "../../../src/pages/about/AboutPage";

vi.mock("react-github-calendar", () => {
  const GitHubCalendar = (): never => {
    throw new Error("calendar failed");
  };
  return { default: GitHubCalendar, GitHubCalendar };
});

describe("AboutPage with a calendar that throws", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders nothing for the calendar and keeps every other section", () => {
    renderAt(<AboutPage />, "/about");
    expect(screen.queryByTestId("github-calendar")).toBeNull();
    expect(screen.queryByText("Something went wrong")).toBeNull();
    expect(
      screen.getByRole("heading", { level: 1, name: "Know Who I'M" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Days I Code" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Tools I use" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(3);
  });
});
