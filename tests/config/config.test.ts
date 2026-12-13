import { describe, expect, it } from "vitest";
import { ROUTES } from "../../src/routes";
import {
  NAVBAR_STICKY_OFFSET_PX,
  PRELOADER_DURATION_MS,
} from "../../src/config/constants";
import { site } from "../../src/config/site";

describe("Site_Config (R11.1)", () => {
  it("holds the required values", () => {
    expect(site).toEqual({
      url: "https://tutqq.vercel.app",
      owner: {
        fullName: "Trương Quang Quốc Tự",
        nickname: "Marcus",
        displayName: "Marcus Trương",
      },
      githubUsername: "zicall",
      repositoryUrl: "https://github.com/zicall/portfolio",
      blogUrl: "https://viblo.asia/u/tutqq",
      social: {
        github: "https://github.com/zicall",
        facebook: "https://www.facebook.com/tutqq96",
        linkedin: "https://www.linkedin.com/in/tutqq/",
      },
    });
  });

  it("is frozen", () => {
    expect(Object.isFrozen(site)).toBe(true);
    expect(Object.isFrozen(site.owner)).toBe(true);
    expect(Object.isFrozen(site.social)).toBe(true);
  });
});

describe("constants (R2.7, R3.7)", () => {
  it("has the required durations", () => {
    expect(PRELOADER_DURATION_MS).toBe(1200);
    expect(NAVBAR_STICKY_OFFSET_PX).toBe(20);
  });
});

describe("ROUTES (R1.1, R1.3)", () => {
  it("holds the four page addresses", () => {
    expect(ROUTES).toEqual({
      home: "/",
      about: "/about",
      projects: "/project",
      resume: "/resume",
    });
  });
});
