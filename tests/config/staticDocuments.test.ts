import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { applySiteUrl } from "../../vite.config";
import { site } from "../../src/config/site";

const root = resolve(__dirname, "../..");
const read = (path: string): string =>
  readFileSync(resolve(root, path), "utf8");

const TITLE = "Marcus Trương | Portfolio";
const DESCRIPTION = "Self Developed personal website built with React.js";
const IMAGE = `${site.url}/og-image.png`;

const rawHtml = read("index.html");
const html = applySiteUrl(rawHtml, site.url);
const doc = new DOMParser().parseFromString(html, "text/html");

// Annex B section 8.1, in document order: [selector, attribute, value]
const expectedHead: [string, string, string][] = [
  ["meta[charset]", "charset", "utf-8"],
  ['link[rel="icon"]', "href", "favicon.png"],
  ['meta[name="viewport"]', "content", "width=device-width, initial-scale=1"],
  ['meta[name="theme-color"]', "content", "#000000"],
  ['link[rel="manifest"]', "href", "manifest.json"],
  ["title", "", TITLE],
  ['meta[name="description"]', "content", DESCRIPTION],
  ['meta[itemprop="name"]', "content", TITLE],
  ['meta[itemprop="description"]', "content", DESCRIPTION],
  ['meta[itemprop="image"]', "content", IMAGE],
  ['meta[property="og:url"]', "content", site.url],
  ['meta[property="og:type"]', "content", "website"],
  ['meta[property="og:title"]', "content", TITLE],
  ['meta[property="og:description"]', "content", DESCRIPTION],
  ['meta[property="og:image"]', "content", IMAGE],
  ['meta[name="twitter:card"]', "content", "summary_large_image"],
  ['meta[name="twitter:title"]', "content", TITLE],
  ['meta[name="twitter:description"]', "content", DESCRIPTION],
  ['meta[name="twitter:image"]', "content", IMAGE],
];

describe("index.html", () => {
  it("declares lang en and a viewport", () => {
    expect(doc.documentElement.getAttribute("lang")).toBe("en");
    expect(doc.querySelectorAll('meta[name="viewport"]')).toHaveLength(1);
  });

  it("holds every tag of Annex B section 8.1 with its value", () => {
    for (const [selector, attribute, value] of expectedHead) {
      const element = doc.head.querySelector(selector);
      expect(element, selector).not.toBeNull();
      const actual = attribute
        ? element?.getAttribute(attribute)
        : element?.textContent;
      expect(actual, selector).toBe(value);
    }
  });

  it("lists the head tags in the order of Annex B section 8.1", () => {
    const elements = expectedHead.map(([selector]) =>
      doc.head.querySelector(selector),
    );
    const positions = elements.map((element) =>
      element ? Array.from(doc.head.children).indexOf(element) : -1,
    );
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
    expect(new Set(positions).size).toBe(expectedHead.length);
  });

  it("has exactly one description", () => {
    expect(doc.querySelectorAll('meta[name="description"]')).toHaveLength(1);
  });

  it("writes the site URL as a placeholder in the four absolute URLs", () => {
    expect(rawHtml.match(/%SITE_URL%/g)).toHaveLength(4);
    expect(html).not.toContain("%SITE_URL%");
    expect(rawHtml).not.toContain("https://");
  });

  it("has the noscript text, the root element, and the module script", () => {
    expect(doc.body.querySelector("noscript")?.textContent).toBe(
      "You need to enable JavaScript to run this app.",
    );
    expect(doc.getElementById("root")).not.toBeNull();
    expect(
      doc.querySelector('script[type="module"]')?.getAttribute("src"),
    ).toBe("/src/main.tsx");
  });

  it("does not contain the legacy spelling MarcusTruong", () => {
    expect(html).not.toContain("MarcusTruong");
  });
});

describe("applySiteUrl", () => {
  it("replaces every placeholder", () => {
    expect(applySiteUrl("%SITE_URL% and %SITE_URL%/x", "https://a.b")).toBe(
      "https://a.b and https://a.b/x",
    );
  });
});

describe("manifest.json", () => {
  const manifest = JSON.parse(read("public/manifest.json")) as {
    icons: { src: string; sizes: string; type: string }[];
  } & Record<string, unknown>;

  it("keeps the legacy values of Annex B section 8.2", () => {
    expect(manifest).toMatchObject({
      short_name: "Marcus Trương",
      name: TITLE,
      start_url: ".",
      display: "standalone",
      theme_color: "#000000",
      background_color: "#ffffff",
    });
  });

  it("lists the favicon with its real size of 24x24", () => {
    expect(manifest.icons).toContainEqual({
      src: "favicon.png",
      sizes: "24x24",
      type: "image/png",
    });
  });

  // D18: the Owner has not supplied the icon files yet.
  it.skip("D18 pending: lists icon-192.png at 192x192", () => {
    expect(manifest.icons).toContainEqual({
      src: "icon-192.png",
      sizes: "192x192",
      type: "image/png",
    });
  });

  it.skip("D18 pending: lists icon-512.png at 512x512", () => {
    expect(manifest.icons).toContainEqual({
      src: "icon-512.png",
      sizes: "512x512",
      type: "image/png",
    });
  });
});

describe("robots.txt", () => {
  it("has the three lines of Annex B section 8.3", () => {
    expect(read("public/robots.txt").trimEnd().split(/\r?\n/)).toEqual([
      "# https://www.robotstxt.org/robotstxt.html",
      "User-agent: *",
      "Disallow:",
    ]);
  });
});

describe("vercel.json", () => {
  it("matches the deployment settings of the design", () => {
    expect(JSON.parse(read("vercel.json"))).toEqual({
      framework: "vite",
      installCommand: "npm install",
      buildCommand: "npm run build",
      outputDirectory: "dist",
      rewrites: [{ source: "/(.*)", destination: "/index.html" }],
    });
  });
});
