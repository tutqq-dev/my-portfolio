import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { AiOutlineHome } from "react-icons/ai";
import { certifications } from "../../src/data/certifications";
import {
  goldenSampleProjectImage,
  localBackendProjectImage,
  portfolioProjectImage,
  simpleBankProjectImage,
} from "../../src/data/images";
import { navigation } from "../../src/data/navigation";
import { projects } from "../../src/data/projects";
import { skills } from "../../src/data/skills";
import { socialLinks } from "../../src/data/socialLinks";
import { titles } from "../../src/data/titles";
import { tools } from "../../src/data/tools";
import {
  validateCertification,
  validateCertifications,
  validateNavigation,
  validateNavigationEntry,
  validateProject,
  validateProjects,
  validateSkills,
  validateSocialLink,
  validateSocialLinks,
  validateTechEntry,
  validateTitle,
  validateTitles,
  validateTools,
} from "../../src/data/validation";

describe("real Content_Modules pass their validators (R11.10, R19.9)", () => {
  it("accepts every module", () => {
    expect(validateNavigation(navigation)).toEqual([]);
    expect(validateTitles(titles)).toEqual([]);
    expect(validateProjects(projects)).toEqual([]);
    expect(validateCertifications(certifications)).toEqual([]);
    expect(validateSkills(skills)).toEqual([]);
    expect(validateTools(tools)).toEqual([]);
    expect(validateSocialLinks(socialLinks)).toEqual([]);
  });
});

describe("inventories (R11.3 to R11.7)", () => {
  it("projects list the four repositories in order", () => {
    expect(
      projects.map((p) => [p.title, p.repoUrl, p.demoUrl, p.image]),
    ).toEqual([
      [
        "Golden Sample Services",
        "https://github.com/zicall/golden-sample-services",
        undefined,
        goldenSampleProjectImage,
      ],
      [
        "Local Backend Setup",
        "https://github.com/zicall/local-backend-setup",
        undefined,
        localBackendProjectImage,
      ],
      [
        "Simple Bank",
        "https://github.com/zicall/simple-bank",
        undefined,
        simpleBankProjectImage,
      ],
      [
        "Portfolio",
        "https://github.com/zicall/portfolio",
        "https://tutqq.vercel.app",
        portfolioProjectImage,
      ],
    ]);
    for (const project of projects) {
      expect(project.description.length).toBeGreaterThan(20);
      expect(project.image.src).toMatch(/svg|\.png$/);
    }
  });
  it("certifications match R11.5", () => {
    const base =
      "https://www.coursera.org/account/accomplishments/specialization/certificate/";
    expect(certifications.map((c) => [c.title, c.credentialUrl])).toEqual([
      [
        "IBM Full Stack Software Developer Specialization",
        `${base}8UHKKBS8F3PJ`,
      ],
      [
        "Cloud Application Development Foundations Specialization",
        `${base}4PJNMAHZM55S`,
      ],
      [
        "IBM DevOps and Software Engineering Specialization",
        `${base}LSA8Y5HZHPUU`,
      ],
    ]);
    const files = [
      "IBMFullStackSoftwareDeveloper",
      "CloudApplicationDevelopmentFoundations",
      "IBMDevOpsandSoftwareEngineering",
    ];
    certifications.forEach((c, i) => {
      expect(c.image.src).toContain(`Certificate/${files[i]}`);
    });
  });

  it("skills match R11.6", () => {
    expect(skills.map((s) => s.name)).toEqual([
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
    ]);
  });

  it("tools match R11.7", () => {
    expect(tools.map((t) => t.name)).toEqual([
      "Docker",
      "Kubernetes",
      "AWS",
      "Elastic Stack",
      "Kiro",
    ]);
  });

  it("navigation, titles, and social links are defined (R11.3)", () => {
    expect(navigation.map((n) => n.label)).toEqual([
      "Home",
      "About",
      "Projects",
      "Resume",
      "Blogs",
    ]);
    expect(titles).toEqual([
      "Java Backend Engineer",
      "Digital Banking Engineer",
      "Distributed Systems Engineer",
    ]);
    expect(socialLinks.map((s) => s.name)).toEqual([
      "GitHub",
      "Facebook",
      "LinkedIn",
    ]);
  });
});

describe("entry validators", () => {
  it("project: reports empty, invalid, and missing fields", () => {
    expect(validateProject(projects[0])).toEqual([]);
    expect(validateProject(null)).toEqual([
      "title",
      "description",
      "image",
      "imageAlt",
      "repoUrl",
    ]);
    expect(
      validateProject({
        title: "  ",
        description: 3,
        image: { src: "x", width: 0, height: 1 },
        imageAlt: "",
        repoUrl: "http://a.b",
        demoUrl: "ftp://x",
      }),
    ).toEqual([
      "title",
      "description",
      "image",
      "imageAlt",
      "repoUrl",
      "demoUrl",
    ]);
    expect(validateProject({ ...projects[0], repoUrl: "https://" })).toEqual([
      "repoUrl",
    ]);
  });

  it("image: needs source and positive finite sizes", () => {
    const base = { ...certifications[0] };
    for (const bad of [
      { src: "", width: 1, height: 1 },
      { src: "a", width: 1, height: -1 },
      { src: "a", width: Number.NaN, height: 1 },
      "a",
    ]) {
      expect(validateCertification({ ...base, image: bad })).toEqual(["image"]);
    }
  });

  it("certification, tech entry, and social link", () => {
    expect(validateCertification({})).toEqual([
      "title",
      "image",
      "credentialUrl",
    ]);
    expect(validateTechEntry({ name: "", icon: undefined })).toEqual([
      "name",
      "icon",
    ]);
    expect(
      validateTechEntry({ name: "a", icon: { render: () => null } }),
    ).toEqual([]);
    expect(validateTechEntry({ name: "a", icon: null })).toEqual(["icon"]);
    expect(validateSocialLink([])).toEqual(["name", "url", "icon"]);
    expect(validateSocialLink({ name: "a", url: "x", icon: 1 })).toEqual([
      "url",
      "icon",
    ]);
  });

  it("title", () => {
    expect(validateTitle("Dev")).toEqual([]);
    expect(validateTitle("")).toEqual(["title"]);
    expect(validateTitle(5)).toEqual(["title"]);
  });

  it("navigation entry: exactly one of to and href", () => {
    const icon = AiOutlineHome;
    expect(validateNavigationEntry({ label: "a", icon, to: "/" })).toEqual([]);
    expect(
      validateNavigationEntry({ label: "a", icon, href: "https://a.b" }),
    ).toEqual([]);
    expect(validateNavigationEntry({ label: "a", icon })).toEqual([
      "to",
      "href",
    ]);
    expect(
      validateNavigationEntry({
        label: "a",
        icon,
        to: "/",
        href: "https://a.b",
      }),
    ).toEqual(["to", "href"]);
    expect(validateNavigationEntry({ label: "a", icon, to: "" })).toEqual([
      "to",
    ]);
    expect(validateNavigationEntry({ label: "a", icon, href: "/x" })).toEqual([
      "href",
    ]);
    expect(validateNavigationEntry(undefined)).toEqual([
      "label",
      "icon",
      "to",
      "href",
    ]);
  });
});

describe("list validators", () => {
  it("report the index of a broken entry", () => {
    const bad = { ...skills[0], name: "" };
    expect(validateSkills([skills[1], bad])).toEqual(["1.name"]);
  });

  it("report duplicate keys", () => {
    expect(validateTools([tools[0], tools[0]])).toEqual(["1.name"]);
    expect(validateTitles(["A", "B", "A"])).toEqual(["2.title"]);
    expect(validateNavigation([navigation[0], navigation[0]])).toEqual([
      "1.label",
    ]);
    expect(validateProjects([projects[0], projects[0]])).toEqual(["1.title"]);
    expect(validateSocialLinks([socialLinks[0], socialLinks[0]])).toEqual([
      "1.name",
    ]);
  });

  it("treat a non-array as an empty list", () => {
    expect(validateSkills(undefined)).toEqual([]);
  });

  it("do not count an empty key as a duplicate", () => {
    expect(validateTitles(["", ""])).toEqual(["0.title", "1.title"]);
  });
});

// Feature: portfolio-rebuild, Property 9: Validation reports every missing required field
// **Validates: Requirements 11.10**
describe("Property 9: Validation reports every missing required field", () => {
  const text = fc.stringMatching(/^[A-Za-z0-9]{1,12}$/).map((s) => s);
  const url = text.map((s) => `https://example.com/${s}`);
  const image = fc.record({
    src: text,
    width: fc.integer({ min: 1, max: 4000 }),
    height: fc.integer({ min: 1, max: 4000 }),
  });
  const icon = fc.constant(AiOutlineHome);

  type Case = {
    entry: Record<string, unknown>;
    required: string[];
    validate: (entry: unknown) => string[];
  };

  const navTo = fc.record({ label: text, icon, to: text });
  const navHref = fc.record({ label: text, icon, href: url });
  const project = fc.record({
    title: text,
    description: text,
    image,
    imageAlt: text,
    repoUrl: url,
  });
  const certification = fc.record({
    title: text,
    image,
    credentialUrl: url,
  });
  const tech = fc.record({ name: text, icon });
  const social = fc.record({ name: text, url, icon });

  const cases: fc.Arbitrary<Case> = fc.oneof(
    navTo.map((entry) => ({
      entry,
      required: ["label", "icon", "to"],
      validate: validateNavigationEntry,
    })),
    navHref.map((entry) => ({
      entry,
      required: ["label", "icon", "href"],
      validate: validateNavigationEntry,
    })),
    project.map((entry) => ({
      entry,
      required: ["title", "description", "image", "imageAlt", "repoUrl"],
      validate: validateProject,
    })),
    certification.map((entry) => ({
      entry,
      required: ["title", "image", "credentialUrl"],
      validate: validateCertification,
    })),
    tech.map((entry) => ({
      entry,
      required: ["name", "icon"],
      validate: validateTechEntry,
    })),
    social.map((entry) => ({
      entry,
      required: ["name", "url", "icon"],
      validate: validateSocialLink,
    })),
  );

  it("reports nothing for valid entries and the removed field otherwise", () => {
    fc.assert(
      fc.property(cases, fc.nat(), fc.boolean(), (c, pick, remove) => {
        expect(c.validate(c.entry)).toEqual([]);
        const field = c.required[pick % c.required.length] as string;
        const broken: Record<string, unknown> = { ...c.entry };
        if (remove) {
          delete broken[field];
        } else if (field === "icon") {
          broken[field] = null;
        } else if (field === "image") {
          broken[field] = { src: "", width: 1, height: 1 };
        } else {
          broken[field] = "";
        }
        expect(c.validate(broken)).toContain(field);
      }),
      { numRuns: 200 },
    );
  });

  it("reports an empty title", () => {
    fc.assert(
      fc.property(text, fc.constantFrom("", "   ", undefined), (t, empty) => {
        expect(validateTitle(t)).toEqual([]);
        expect(validateTitle(empty)).toEqual(["title"]);
      }),
      { numRuns: 100 },
    );
  });
});
