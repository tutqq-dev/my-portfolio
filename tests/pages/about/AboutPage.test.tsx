import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { calendarProps } from "../../support/setup";
import { renderAt } from "../../support/render";
import { AboutPage } from "../../../src/pages/about/AboutPage";

describe("AboutPage", () => {
  it("has one level 1 heading and the four level 2 headings with accents", () => {
    renderAt(<AboutPage />, "/about");
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(h1).toHaveTextContent("Know Who I'M");
    expect(h1.querySelector(".purple")?.textContent).toBe("I'M");
    const h2s = screen.getAllByRole("heading", { level: 2 });
    expect(h2s.map((h) => h.textContent)).toEqual([
      "Professional Skillset",
      "Tools I use",
      "My Certifications",
      "Days I Code",
    ]);
    expect(h2s.map((h) => h.querySelector(".purple")?.textContent)).toEqual([
      "Skillset",
      "Tools",
      "Certifications",
      "Code",
    ]);
  });

  it("shows the biography with its accent phrases", () => {
    const { container } = renderAt(<AboutPage />, "/about");
    const bio = container.querySelector(".about-bio");
    expect(bio?.textContent).toBe(
      "Hi Everyone, I am Marcus Trương from Ho Chi Minh city, VietnamI am a backend engineer at OCB Bank, with 6+ years of Java microservices for digital banking.Apart from coding, some other activities that I love to do!",
    );
    expect(
      Array.from(bio?.querySelectorAll(".purple") ?? []).map(
        (e) => e.textContent,
      ),
    ).toEqual([
      "Marcus Trương",
      "Ho Chi Minh city, Vietnam",
      "backend engineer",
      "OCB Bank",
    ]);
    expect(bio?.querySelectorAll("br")).toHaveLength(3);
  });

  it("lists the three activities with a hidden icon each", () => {
    renderAt(<AboutPage />, "/about");
    const items = screen.getAllByRole("listitem");
    expect(items.map((li) => li.textContent?.trim())).toEqual([
      "Reading books",
      "Learning new skills",
      "Travelling",
    ]);
    for (const li of items) {
      expect(li.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    }
  });

  it("shows the quote and its attribution", () => {
    renderAt(<AboutPage />, "/about");
    expect(
      screen.getByText('"Knowing is not enough, we must apply."'),
    ).toBeInTheDocument();
    expect(screen.getByText("Leonardo da Vinci")).toBeInTheDocument();
  });

  it("shows the about image with its alternative text", () => {
    renderAt(<AboutPage />, "/about");
    const image = screen.getByAltText("Illustration of a laptop");
    expect(image.getAttribute("src")).toContain("about");
    expect(image).toHaveClass("img-fluid");
  });

  it("shows 10 skills, 5 tools, and 3 certification cards in order", () => {
    renderAt(<AboutPage />, "/about");
    const cells = screen
      .getAllByRole("img")
      .filter((el) => el.classList.contains("tech-icons"));
    expect(cells.map((c) => c.getAttribute("aria-label"))).toEqual([
      "Java",
      "Spring Boot",
      "Apache Kafka",
      "RabbitMQ",
      "PostgreSQL",
      "Oracle",
      "MongoDB",
      "Redis",
      "Keycloak",
      "OpenAPI",
      "Docker",
      "Kubernetes",
      "AWS",
      "Elastic Stack",
      "Kiro",
    ]);
    const h3s = screen.getAllByRole("heading", { level: 3 });
    expect(h3s.map((h) => h.textContent)).toEqual([
      "IBM Full Stack Software Developer Specialization",
      "Cloud Application Development Foundations Specialization",
      "IBM DevOps and Software Engineering Specialization",
    ]);
    const links = screen.getAllByRole("link", { name: /^View credential: / });
    expect(links).toHaveLength(3);
    expect(links.map((l) => l.textContent?.trim())).toEqual([
      "View credential",
      "View credential",
      "View credential",
    ]);
    expect(links[0]).toHaveAccessibleName(
      "View credential: IBM Full Stack Software Developer Specialization",
    );
    expect(links[0]).toHaveAttribute(
      "href",
      "https://www.coursera.org/account/accomplishments/specialization/certificate/8UHKKBS8F3PJ",
    );
    expect(
      screen.getByAltText(
        "IBM DevOps and Software Engineering Specialization certificate",
      ),
    ).toBeInTheDocument();
  });

  it("passes the calendar settings to the calendar", () => {
    renderAt(<AboutPage />, "/about");
    expect(screen.getByTestId("github-calendar")).toBeInTheDocument();
    const props = calendarProps().at(-1) as Record<string, unknown>;
    expect(props).toMatchObject({
      username: "zicall",
      blockSize: 15,
      blockMargin: 5,
      fontSize: 16,
    });
    const scale = (props.theme as { dark: string[] }).dark;
    expect(scale).toHaveLength(5);
    expect(scale.at(-1)).toBe("#c084f5");
  });
});
