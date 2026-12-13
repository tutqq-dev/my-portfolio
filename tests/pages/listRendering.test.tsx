import { cleanup, render } from "@testing-library/react";
import * as fc from "fast-check";
import { SiReact } from "react-icons/si";
import { afterEach, describe, it } from "vitest";
import { IconGrid } from "../../src/components/IconGrid";
import type { Certification, Project, TechEntry } from "../../src/data/types";
import { CertificationList } from "../../src/pages/about/CertificationList";
import { ProjectList } from "../../src/pages/projects/ProjectList";

// Feature: portfolio-rebuild, Property 7: Lists render one item per entry, in order
// **Validates: Requirements 6.6, 6.7, 6.8, 7.2, 9.5, 11.8, 11.9**

afterEach(cleanup);

const nameArb = fc.stringMatching(/^[A-Za-z0-9]{1,16}$/);
const namesArb = fc.uniqueArray(nameArb, { minLength: 0, maxLength: 12 });
const image = { src: "/img.png", width: 10, height: 10 };
const runs = { numRuns: 100 };

describe("Property 7: Lists render one item per entry, in order", () => {
  it("IconGrid renders one img-role cell per entry, in order, named by entry", () => {
    fc.assert(
      fc.property(namesArb, (names) => {
        const entries: TechEntry[] = names.map((name) => ({
          name,
          icon: SiReact,
        }));
        const { getAllByRole, queryAllByRole, unmount } = render(
          <IconGrid entries={entries} />,
        );
        try {
          const cells = names.length
            ? getAllByRole("img")
            : queryAllByRole("img");
          return (
            cells.length === names.length &&
            cells.every((c, i) => c.getAttribute("aria-label") === names[i])
          );
        } finally {
          unmount();
        }
      }),
      runs,
    );
  });

  it("ProjectList renders one card per project, in order", () => {
    fc.assert(
      fc.property(
        namesArb,
        fc.array(fc.boolean(), { maxLength: 12 }),
        (names, demos) => {
          const projects: Project[] = names.map((title, i) => ({
            title,
            description: `About ${title}`,
            image,
            imageAlt: `${title} image`,
            repoUrl: `https://example.com/repo/${i}`,
            demoUrl: demos[i] ? `https://example.com/demo/${i}` : undefined,
          }));
          const { container, unmount } = render(
            <ProjectList projects={projects} />,
          );
          try {
            const headings = Array.from(
              container.querySelectorAll(".card .card-title"),
            );
            return (
              container.querySelectorAll(".card").length === names.length &&
              headings.length === names.length &&
              headings.every((h, i) => h.textContent === names[i])
            );
          } finally {
            unmount();
          }
        },
      ),
      runs,
    );
  });

  it("CertificationList renders one card per certification, in order", () => {
    fc.assert(
      fc.property(namesArb, (names) => {
        const certifications: Certification[] = names.map((title, i) => ({
          title,
          image,
          credentialUrl: `https://example.com/cert/${i}`,
        }));
        const { container, unmount } = render(
          <CertificationList certifications={certifications} />,
        );
        try {
          const headings = Array.from(
            container.querySelectorAll(".card .card-title"),
          );
          return (
            container.querySelectorAll(".card").length === names.length &&
            headings.length === names.length &&
            headings.every((h, i) => h.textContent === names[i])
          );
        } finally {
          unmount();
        }
      }),
      runs,
    );
  });
});
