import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { particleOptions, setReducedMotion } from "../support/setup";
import { ParticleBackground } from "../../src/components/ParticleBackground";

type Options = {
  detectRetina: boolean;
  particles: {
    number: {
      value: number;
      density: { enable: boolean; width: number; height: number };
    };
    size: { value: number };
    opacity: {
      value: { min: number };
      animation: { enable: boolean; speed: number };
    };
    move: { enable: boolean; direction: string; speed: number };
    links: { enable: boolean };
  };
  interactivity: {
    events: { onClick: { enable: boolean; mode: string } };
    modes: { push: { quantity: number } };
  };
};

function lastOptions(): Options {
  const all = particleOptions();
  return all[all.length - 1] as Options;
}

describe("ParticleBackground", () => {
  it("renders the element with the identifier tsparticles", () => {
    render(<ParticleBackground />);
    expect(screen.getByTestId("particles")).toHaveAttribute(
      "id",
      "tsparticles",
    );
  });

  it("passes the recorded settings when motion is allowed", () => {
    setReducedMotion(false);
    render(<ParticleBackground />);
    const o = lastOptions();
    expect(o.particles.number).toEqual({
      value: 160,
      density: { enable: true, width: 1500, height: 1000 },
    });
    expect(o.particles.size.value).toBe(1);
    expect(o.particles.opacity.value.min).toBe(0.05);
    expect(o.particles.opacity.animation).toMatchObject({
      enable: true,
      speed: 1,
    });
    expect(o.particles.move).toMatchObject({
      enable: true,
      direction: "right",
      speed: 0.05,
    });
    expect(o.particles.links.enable).toBe(false);
    expect(o.interactivity.events.onClick).toEqual({
      enable: true,
      mode: "push",
    });
    expect(o.interactivity.modes.push.quantity).toBe(1);
    expect(o.detectRetina).toBe(true);
  });

  it("disables movement under reduced motion and keeps the other settings", () => {
    setReducedMotion(true);
    render(<ParticleBackground />);
    const o = lastOptions();
    expect(o.particles.move.enable).toBe(false);
    expect(o.particles.number.value).toBe(160);
    expect(o.detectRetina).toBe(true);
  });
});
