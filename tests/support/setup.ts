import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import fc from "fast-check";
import { createElement, type ReactNode } from "react";
import { afterEach, beforeEach, vi } from "vitest";

fc.configureGlobal({ numRuns: 100 });

/** State shared between the doubles below and the tests. Kept on globalThis so every module instance sees the same object. */
interface Doubles {
  particleOptions: unknown[];
  calendarProps: unknown[];
  typewriterOptions: unknown[];
  matchesQuery: (query: string) => boolean;
  mediaListeners: Set<{
    query: string;
    listener: (event: MediaQueryListEvent) => void;
  }>;
}

const DOUBLES_KEY = "__testDoubles__";
type WithDoubles = typeof globalThis & { [DOUBLES_KEY]?: Doubles };

function freshDoubles(): Doubles {
  return {
    particleOptions: [],
    calendarProps: [],
    typewriterOptions: [],
    matchesQuery: () => false,
    mediaListeners: new Set(),
  };
}

function doubles(): Doubles {
  const holder = globalThis as WithDoubles;
  holder[DOUBLES_KEY] ??= freshDoubles();
  return holder[DOUBLES_KEY];
}

/** Options received by each particle component render, in order. */
export const particleOptions = (): unknown[] => doubles().particleOptions;
/** Props received by each calendar render, in order. */
export const calendarProps = (): unknown[] => doubles().calendarProps;
/** Options received by each typewriter mount, in order. */
export const typewriterOptions = (): unknown[] => doubles().typewriterOptions;
/** Sets the result of every media query; a function decides per query. */
export function setMatchMedia(
  matches: boolean | ((query: string) => boolean),
): void {
  const state = doubles();
  state.matchesQuery = typeof matches === "function" ? matches : () => matches;
  for (const { query, listener } of state.mediaListeners) {
    listener({
      matches: state.matchesQuery(query),
      media: query,
    } as MediaQueryListEvent);
  }
}
/** Shorthand for the reduced-motion preference. */
export function setReducedMotion(reduced: boolean): void {
  setMatchMedia((query) => query.includes("prefers-reduced-motion") && reduced);
}

vi.mock("@tsparticles/react", () => {
  const Particles = (props: { id?: string; options?: unknown }): ReactNode => {
    doubles().particleOptions.push(props.options);
    return createElement("div", { "data-testid": "particles", id: props.id });
  };
  return {
    default: Particles,
    Particles,
    ParticlesProvider: ({ children }: { children?: ReactNode }): ReactNode =>
      children,
    useParticlesProvider: () => ({ loaded: true }),
  };
});

vi.mock("@tsparticles/slim", () => ({
  loadSlim: async (): Promise<void> => undefined,
}));

vi.mock("react-github-calendar", () => {
  const GitHubCalendar = (props: object): ReactNode => {
    doubles().calendarProps.push(props);
    return createElement("div", { "data-testid": "github-calendar" });
  };
  return { default: GitHubCalendar, GitHubCalendar };
});

vi.mock("typewriter-effect", () => {
  const Typewriter = (props: { options?: unknown }): ReactNode => {
    doubles().typewriterOptions.push(props.options);
    return createElement("div", { "data-testid": "typewriter" });
  };
  return { default: Typewriter };
});

beforeEach(() => {
  (globalThis as WithDoubles)[DOUBLES_KEY] = freshDoubles();

  globalThis.fetch = (() => {
    throw new Error(
      "Network access is not allowed in tests: fetch was called.",
    );
  }) as typeof fetch;

  window.matchMedia = ((query: string): MediaQueryList => {
    const state = doubles();
    const list = {
      media: query,
      onchange: null,
      get matches() {
        return state.matchesQuery(query);
      },
      addEventListener: (
        _type: string,
        listener: (event: MediaQueryListEvent) => void,
      ) => {
        state.mediaListeners.add({ query, listener });
      },
      removeEventListener: (
        _type: string,
        listener: (event: MediaQueryListEvent) => void,
      ) => {
        for (const item of state.mediaListeners) {
          if (item.listener === listener) state.mediaListeners.delete(item);
        }
      },
      addListener: (listener: (event: MediaQueryListEvent) => void) => {
        state.mediaListeners.add({ query, listener });
      },
      removeListener: (listener: (event: MediaQueryListEvent) => void) => {
        for (const item of state.mediaListeners) {
          if (item.listener === listener) state.mediaListeners.delete(item);
        }
      },
      dispatchEvent: () => false,
    };
    return list as unknown as MediaQueryList;
  }) as typeof window.matchMedia;
});

afterEach(() => {
  cleanup();
});
