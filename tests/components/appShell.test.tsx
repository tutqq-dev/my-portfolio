import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, useNavigate } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PageErrorBoundary } from "../../src/components/PageErrorBoundary";
import { Preloader } from "../../src/components/Preloader";
import { ScrollToTop } from "../../src/components/ScrollToTop";

afterEach(() => vi.restoreAllMocks());

describe("Preloader", () => {
  it("shows the overlay only while visible", () => {
    const { rerender } = render(<Preloader visible />);
    const overlay = screen.getByTestId("preloader");
    expect(overlay).toHaveClass("preloader");
    expect(overlay).toHaveAttribute("aria-hidden", "true");
    rerender(<Preloader visible={false} />);
    expect(screen.queryByTestId("preloader")).toBeNull();
  });
});

describe("ScrollToTop", () => {
  it("scrolls to the top once per address change", () => {
    const scrollTo = vi
      .spyOn(window, "scrollTo")
      .mockImplementation(() => undefined);
    function Go() {
      const navigate = useNavigate();
      return <button onClick={() => navigate("/about")}>go</button>;
    }
    render(
      <MemoryRouter initialEntries={["/"]}>
        <ScrollToTop />
        <Go />
      </MemoryRouter>,
    );
    scrollTo.mockClear();
    fireEvent.click(screen.getByText("go"));
    expect(scrollTo).toHaveBeenCalledTimes(1);
    expect(scrollTo).toHaveBeenCalledWith(0, 0);
  });
});

describe("PageErrorBoundary", () => {
  it("shows the fallback and recovers on Try again", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    let shouldThrow = true;
    function Child() {
      if (shouldThrow) throw new Error("boom");
      return <p>child</p>;
    }
    render(
      <MemoryRouter>
        <PageErrorBoundary resetKey="/">
          <Child />
        </PageErrorBoundary>
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: "Something went wrong" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "This page could not be displayed. Try again, or go back to Home.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go to Home" })).toHaveAttribute(
      "href",
      "/",
    );
    shouldThrow = false;
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(screen.getByText("child")).toBeInTheDocument();
  });

  it("clears the error when resetKey changes", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    let shouldThrow = true;
    function Child() {
      if (shouldThrow) throw new Error("boom");
      return <p>child</p>;
    }
    const ui = (key: string) => (
      <MemoryRouter>
        <PageErrorBoundary resetKey={key}>
          <Child />
        </PageErrorBoundary>
      </MemoryRouter>
    );
    const { rerender } = render(ui("/"));
    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
    shouldThrow = false;
    rerender(ui("/about"));
    expect(screen.getByText("child")).toBeInTheDocument();
  });
});
