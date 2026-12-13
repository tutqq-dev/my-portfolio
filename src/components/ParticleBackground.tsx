import Particles, { ParticlesProvider } from "@tsparticles/react";
import type { ISourceOptions } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";
import { useMemo } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

/** The engine loader. Defined once: the provider requires a stable callback. */
const initEngine = (engine: Parameters<typeof loadSlim>[0]): Promise<void> =>
  loadSlim(engine);

function buildOptions(reducedMotion: boolean): ISourceOptions {
  return {
    fullScreen: { enable: false },
    detectRetina: true,
    particles: {
      number: {
        value: 160,
        density: { enable: true, width: 1500, height: 1000 },
      },
      color: { value: "#ffffff" },
      shape: { type: "circle" },
      size: { value: 1 },
      opacity: {
        value: { min: 0.05, max: 1 },
        animation: { enable: true, speed: 1, sync: false },
      },
      move: {
        enable: !reducedMotion,
        direction: "right",
        speed: 0.05,
        outModes: { default: "out" },
      },
      links: { enable: false, opacity: 0.03 },
    },
    interactivity: {
      events: {
        onClick: { enable: true, mode: "push" },
        resize: { enable: true },
      },
      modes: { push: { quantity: 1 } },
    },
  };
}

/** The animated particle layer. Renders nothing until the engine loads, and nothing if loading fails. */
export function ParticleBackground() {
  const reducedMotion = usePrefersReducedMotion();
  const options = useMemo(() => buildOptions(reducedMotion), [reducedMotion]);
  return (
    <ParticlesProvider init={initEngine}>
      <Particles
        id="tsparticles"
        className="particle-layer"
        options={options}
      />
    </ParticlesProvider>
  );
}
