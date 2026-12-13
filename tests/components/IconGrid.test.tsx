import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FaReact } from "react-icons/fa";
import { IconGrid } from "../../src/components/IconGrid";

describe("IconGrid", () => {
  it("renders a cell with role img, the entry name, and a hidden icon", () => {
    render(<IconGrid entries={[{ name: "React", icon: FaReact }]} />);
    const cell = screen.getByRole("img", { name: "React" });
    expect(cell).toHaveClass("col-4", "col-md-2");
    expect(cell.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("shows the entry name as visible text under the icon", () => {
    render(<IconGrid entries={[{ name: "React", icon: FaReact }]} />);
    const cell = screen.getByRole("img", { name: "React" });
    const name = cell.querySelector(".tech-name");
    expect(name).toHaveTextContent("React");
    expect(cell.lastElementChild).toBe(name);
  });

  it("renders one cell per entry in order", () => {
    render(
      <IconGrid
        entries={[
          { name: "A", icon: FaReact },
          { name: "B", icon: FaReact },
        ]}
      />,
    );
    expect(
      screen.getAllByRole("img").map((c) => c.getAttribute("aria-label")),
    ).toEqual(["A", "B"]);
  });
});
