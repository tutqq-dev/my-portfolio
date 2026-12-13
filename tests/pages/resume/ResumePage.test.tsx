import { fireEvent, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderAt } from "../../support/render";
import { ResumePage } from "../../../src/pages/resume/ResumePage";

const download = vi.fn();
vi.mock("../../../src/pages/resume/resumePdf", () => ({
  downloadResumePdf: (markdown: string) => download(markdown),
}));

describe("ResumePage", () => {
  beforeEach(() => {
    download.mockReset();
    download.mockResolvedValue(undefined);
  });

  it("has the hidden level 1 heading and two download buttons around the markdown", () => {
    renderAt(<ResumePage />);
    const h1 = screen.getByRole("heading", { level: 1, name: "Résumé" });
    expect(h1).toHaveClass("visually-hidden");
    const buttons = screen.getAllByRole("button", { name: /Download CV/ });
    expect(buttons).toHaveLength(2);
    const [top, bottom] = buttons as [HTMLElement, HTMLElement];
    const article = screen.getByTestId("resume-markdown");
    expect(top.compareDocumentPosition(article)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(bottom.compareDocumentPosition(article)).toBe(
      Node.DOCUMENT_POSITION_PRECEDING,
    );
  });

  it("shows the resume sections as headings and lists", () => {
    renderAt(<ResumePage />);
    const article = screen.getByTestId("resume-markdown");
    expect(article.querySelector("h2")?.textContent).toBe(
      "TU QUANG QUOC TRUONG (MARCUS)",
    );
    const sections = Array.from(article.querySelectorAll(".resume-md-h2")).map(
      (el) => el.textContent,
    );
    expect(sections).toEqual(["SUMMARY", "EXPERIENCE", "SKILLS", "EDUCATION"]);
    expect(article.querySelectorAll("li").length).toBeGreaterThan(10);
    expect(article.querySelector('a[href^="mailto:"]')).not.toBeNull();
  });

  it("makes the pdf from the markdown when a button is pressed", async () => {
    renderAt(<ResumePage />);
    fireEvent.click(screen.getAllByRole("button", { name: /Download CV/ })[0]!);
    await waitFor(() => expect(download).toHaveBeenCalledTimes(1));
    expect(String(download.mock.calls[0]?.[0])).toContain("# TU QUANG");
  });

  it("shows an error when the pdf cannot be made", async () => {
    download.mockRejectedValue(new Error("boom"));
    renderAt(<ResumePage />);
    fireEvent.click(screen.getAllByRole("button", { name: /Download CV/ })[0]!);
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "The PDF could not be created",
    );
  });
});
