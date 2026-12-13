import { site } from "../config/site";
import {
  goldenSampleProjectImage,
  localBackendProjectImage,
  portfolioProjectImage,
  simpleBankProjectImage,
} from "./images";
import type { Project } from "./types";

// The repositories shown on the Projects page, in order. A fork says so in its description.
export const projects: Project[] = [
  {
    title: "Golden Sample Services",
    description:
      "Reference microservices system on the Backbase Service SDK with Java 21 and Spring Boot 3: API-first OpenAPI, domain events over ActiveMQ, Pact contract tests, Docker and Kubernetes.",
    image: goldenSampleProjectImage,
    imageAlt: "Cover of the Golden Sample Services project",
    repoUrl: `${site.social.github}/golden-sample-services`,
  },
  {
    title: "Local Backend Setup",
    description:
      "Docker Compose environment for running Backbase backend services on a laptop. Fork of Backbase/local-backend-setup.",
    image: localBackendProjectImage,
    imageAlt: "Cover of the Local Backend Setup project",
    repoUrl: `${site.social.github}/local-backend-setup`,
  },
  {
    title: "Simple Bank",
    description:
      "A simple bank service in Go, from the Backend Master Class course. Fork of techschool/simplebank.",
    image: simpleBankProjectImage,
    imageAlt: "Cover of the Simple Bank project",
    repoUrl: `${site.social.github}/simple-bank`,
  },
  {
    title: "Portfolio",
    description:
      "This website, built with React, TypeScript, Vite and React-Bootstrap.",
    image: portfolioProjectImage,
    imageAlt: "Screenshot of the Portfolio website",
    repoUrl: site.repositoryUrl,
    demoUrl: site.url,
  },
];
