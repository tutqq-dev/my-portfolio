export const ROUTES = {
  home: "/",
  about: "/about",
  projects: "/project",
  resume: "/resume",
} as const;

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];
