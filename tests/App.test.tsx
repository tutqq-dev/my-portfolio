import { act, fireEvent, render, screen } from "@testing-library/react";
import fc from "fast-check";
import { MemoryRouter, useLocation } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "../src/App";

const control = vi.hoisted(() => ({ projectsThrow: false }));

vi.mock("../src/pages/projects/ProjectsPage", async (importActual) => {
  const actual =
    await importActual<typeof import("../src/pages/projects/ProjectsPage")>();
  return {
    ProjectsPage: () => {
      if (control.projectsThrow) throw new Error("boom");
      return actual.ProjectsPage();
    },
  };
});

function renderApp(address = "/") {
  return render(
    <MemoryRouter initialEntries={[address]}>
      <App />
    </MemoryRouter>,
  );
}

function h1Text(): string | null | undefined {
  return screen.getByRole("heading", { level: 1 }).textContent;
}

beforeEach(() => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => undefined);
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  control.projectsThrow = false;
});

describe("App routes", () => {
  it("shows the Home page at /", async () => {
    renderApp("/");
    expect(h1Text()).toContain("Hi There!");
  });

  it("shows the About page at /about", async () => {
    renderApp("/about");
    expect(h1Text()).toBe("Know Who I'M");
  });

  it("shows the Projects page at /project", async () => {
    renderApp("/project");
    expect(h1Text()).toBe("My Study Projects");
  });

  it("shows the Résumé page at /resume and /resume/", async () => {
    const first = renderApp("/resume");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Résumé" }),
    ).toBeInTheDocument();
    first.unmount();
    renderApp("/resume/");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Résumé" }),
    ).toBeInTheDocument();
  });

  it("redirects every other address to Home", async () => {
    renderApp("/password");
    expect(h1Text()).toContain("Hi There!");
  });
});

describe("App preloader", () => {
  it("shows the overlay and the lock until 1200 ms, then removes both", () => {
    vi.useFakeTimers();
    const { container } = renderApp();
    const app = container.querySelector(".app");
    expect(screen.getByTestId("preloader")).toBeInTheDocument();
    expect(app).toHaveClass("app--loading");

    act(() => {
      vi.advanceTimersByTime(1199);
    });
    expect(screen.getByTestId("preloader")).toBeInTheDocument();
    expect(app).toHaveClass("app--loading");

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(screen.queryByTestId("preloader")).toBeNull();
    expect(app).not.toHaveClass("app--loading");
  });

  it("leaves no pending timer when removed before 1200 ms", () => {
    vi.useFakeTimers();
    const { unmount } = renderApp();
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe("App layout", () => {
  it("renders navigation and main in that order inside the container", () => {
    const { container } = renderApp();
    const app = container.querySelector(".app")!;
    const nav = screen.getByRole("navigation");
    const main = screen.getByRole("main");
    for (const part of [nav, main]) {
      expect(app).toContainElement(part);
    }
    expect(
      nav.compareDocumentPosition(main) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(screen.queryByRole("contentinfo")).toBeNull();
  });

  it("changes page on a link click without a new preloader", () => {
    vi.useFakeTimers();
    vi.spyOn(window, "scrollTo").mockImplementation(() => undefined);
    renderApp("/");
    act(() => {
      vi.advanceTimersByTime(1200);
    });
    expect(screen.queryByTestId("preloader")).toBeNull();

    fireEvent.click(screen.getAllByRole("link", { name: "About" })[0]!);
    expect(h1Text()).toBe("Know Who I'M");
    expect(screen.queryByTestId("preloader")).toBeNull();
  });

  it("keeps one particle layer mounted across a page change", () => {
    vi.spyOn(window, "scrollTo").mockImplementation(() => undefined);
    renderApp("/");
    const before = screen.getAllByTestId("particles");
    expect(before).toHaveLength(1);

    fireEvent.click(screen.getAllByRole("link", { name: "About" })[0]!);
    const after = screen.getAllByTestId("particles");
    expect(after).toHaveLength(1);
    expect(after[0]).toBe(before[0]);
  });

  it("shows the fallback with navigation when a page throws", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    control.projectsThrow = true;
    renderApp("/project");
    expect(
      screen.getByRole("heading", { level: 1, name: "Something went wrong" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });
});

describe("App unknown addresses", () => {
  // Feature: portfolio-rebuild, Property 5: Every unknown address leads to Home
  // **Validates: Requirements 1.2, 1.4, 18.5**
  it("sends every unknown address to Home and never shows the Password_Tool", () => {
    const known = new Set(["/about", "/project", "/resume"]);
    const segment = fc.stringMatching(/^[a-z0-9_-]{1,8}$/);
    const unknown = fc
      .array(segment, { minLength: 1, maxLength: 4 })
      .map((parts) => `/${parts.join("/")}`)
      .filter((path) => !known.has(path));

    fc.assert(
      fc.property(
        fc.oneof(unknown, fc.constantFrom("/password", "/tools/password")),
        (path) => {
          let seen = "";
          function Probe() {
            seen = useLocation().pathname;
            return null;
          }
          const view = render(
            <MemoryRouter initialEntries={[path]}>
              <App />
              <Probe />
            </MemoryRouter>,
          );
          try {
            expect(seen).toBe("/");
            expect(h1Text()).toContain("Hi There!");
            expect(
              screen.queryByRole("heading", { name: /password/i }),
            ).toBeNull();
          } finally {
            view.unmount();
          }
        },
      ),
      { numRuns: 100 },
    );
    // 100 full renders of the App: about 1 s alone, but over the 5 s default when the
    // pre-commit hook runs every test file at once.
  }, 30_000);
});
