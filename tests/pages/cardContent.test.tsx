import { cleanup, render } from "@testing-library/react";
import * as fc from "fast-check";
import { afterEach, describe, it } from "vitest";
import { ContentCard } from "../../src/components/ContentCard";
import type { CardAction, Project } from "../../src/data/types";
import { projectActions } from "../../src/pages/projects/projectActions";

// Feature: portfolio-rebuild, Property 8: A card shows exactly what its data holds
// **Validates: Requirements 7.3, 7.4, 7.5, 9.1, 9.2, 9.3**

afterEach(cleanup);

const image = { src: "/img.png", width: 10, height: 10 };
const textArb = fc.stringMatching(/^[a-zA-Z0-9]{1,20}$/);
const urlArb = fc.webUrl();

const actionArb: fc.Arbitrary<CardAction> = fc.record({
  label: textArb,
  href: urlArb,
});

const projectArb: fc.Arbitrary<Project> = fc.record(
  {
    title: textArb,
    description: textArb,
    image: fc.constant(image),
    imageAlt: textArb,
    repoUrl: urlArb,
    demoUrl: urlArb,
  },
  { requiredKeys: ["title", "description", "image", "imageAlt", "repoUrl"] },
);

function renderCard(description: string | undefined, actions: CardAction[]) {
  return render(
    <ContentCard
      image={image}
      imageAlt="alt"
      title="Title"
      description={description}
      actions={actions}
      headingLevel={3}
    />,
  );
}

function buttonsMatch(container: HTMLElement, actions: CardAction[]): boolean {
  const anchors = Array.from(container.querySelectorAll("a"));
  if (anchors.length !== actions.length) return false;
  return actions.every((action, i) => {
    const a = anchors[i];
    return (
      a !== undefined &&
      a.getAttribute("href") === action.href &&
      a.getAttribute("target") === "_blank" &&
      (a.textContent ?? "").trim() === action.label
    );
  });
}

describe("Property 8: A card shows exactly what its data holds", () => {
  it("shows a description exactly when present, and one button per action in order", () => {
    fc.assert(
      fc.property(
        fc.option(textArb, { nil: undefined }),
        fc.array(actionArb, { minLength: 0, maxLength: 3 }),
        (description, actions) => {
          const { container, unmount } = renderCard(description, actions);
          try {
            const p = container.querySelector("p.card-text");
            const descriptionOk =
              description === undefined
                ? p === null
                : p !== null && p.textContent === description;
            return descriptionOk && buttonsMatch(container, actions);
          } finally {
            unmount();
          }
        },
      ),
      { numRuns: 100 },
    );
  });

  it("gives every project a GitHub action to repoUrl, and a Demo action exactly when demoUrl is present", () => {
    fc.assert(
      fc.property(projectArb, (project) => {
        const actions = projectActions(project);
        const expected: Array<{ label: string; href: string }> = [
          { label: "GitHub", href: project.repoUrl },
        ];
        if (project.demoUrl) {
          expected.push({ label: "Demo", href: project.demoUrl });
        }
        const actionsOk =
          actions.length === expected.length &&
          expected.every(
            (e, i) =>
              actions[i]?.label === e.label && actions[i]?.href === e.href,
          );

        const { container, unmount } = renderCard(project.description, actions);
        try {
          return actionsOk && buttonsMatch(container, expected);
        } finally {
          unmount();
        }
      }),
      { numRuns: 100 },
    );
  });
});
