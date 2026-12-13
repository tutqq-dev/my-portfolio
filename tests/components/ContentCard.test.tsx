import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContentCard } from "../../src/components/ContentCard";
import { PageSection } from "../../src/components/PageSection";

const image = { src: "/a.png", width: 400, height: 300 };
const actions = [
  { label: "GitHub", href: "https://example.com/repo" },
  { label: "Demo", href: "https://example.com/demo" },
];

describe("ContentCard", () => {
  it("renders image, heading, description and one button per action in order", () => {
    render(
      <ContentCard
        image={image}
        imageAlt="Shot"
        title="Project"
        description="About it"
        actions={actions}
        headingLevel={2}
      />,
    );
    const img = screen.getByRole("img", { name: "Shot" });
    expect(img).toHaveAttribute("loading", "lazy");
    expect(img).toHaveAttribute("width", "400");
    expect(img).toHaveAttribute("height", "300");
    expect(
      screen.getByRole("heading", { level: 2, name: "Project" }),
    ).toBeInTheDocument();
    expect(screen.getByText("About it")).toBeInTheDocument();
    const links = screen.getAllByRole("link");
    expect(links.map((l) => l.textContent)).toEqual(["GitHub", "Demo"]);
    expect(links[1]).toHaveAttribute("href", "https://example.com/demo");
    expect(links[1]).toHaveAttribute("target", "_blank");
  });

  it("omits the description and uses the given heading level", () => {
    const { container } = render(
      <ContentCard
        image={image}
        imageAlt="Cert"
        title="Certificate"
        actions={actions.slice(0, 1)}
        headingLevel={3}
      />,
    );
    expect(
      screen.getByRole("heading", { level: 3, name: "Certificate" }),
    ).toBeInTheDocument();
    expect(container.querySelector("p")).toBeNull();
    expect(screen.getAllByRole("link")).toHaveLength(1);
  });

  it("gives an action its full name when one is supplied", () => {
    render(
      <ContentCard
        image={image}
        imageAlt="Cert"
        title="Certificate"
        actions={[
          {
            label: "View credential",
            ariaLabel: "View credential: Certificate",
            href: "https://example.com/cert",
          },
        ]}
        headingLevel={3}
      />,
    );
    const link = screen.getByRole("link", {
      name: "View credential: Certificate",
    });
    expect(link).toHaveTextContent("View credential");
    expect(link).toHaveAttribute("href", "https://example.com/cert");
  });
});

describe("PageSection", () => {
  it("renders its children in a container with the class and identifier, without a particle layer", () => {
    const { container } = render(
      <PageSection className="project-section" id="projects">
        <p>Inside</p>
      </PageSection>,
    );
    const section = container.firstElementChild as HTMLElement;
    expect(section).toHaveClass("project-section");
    expect(section).toHaveAttribute("id", "projects");
    expect(section).toHaveTextContent("Inside");
    expect(container.querySelector("canvas, #tsparticles")).toBeNull();
  });

  it("renders without an identifier when none is given", () => {
    const { container } = render(<PageSection className="x">a</PageSection>);
    expect(container.firstElementChild).not.toHaveAttribute("id");
  });
});
