import { render, type RenderResult } from "@testing-library/react";
import type { ReactElement } from "react";
import { MemoryRouter } from "react-router";

/** Renders `ui` inside a memory router that starts at `address`. */
export function renderAt(ui: ReactElement, address = "/"): RenderResult {
  return render(<MemoryRouter initialEntries={[address]}>{ui}</MemoryRouter>);
}
