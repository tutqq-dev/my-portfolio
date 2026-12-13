import { BsGithub } from "react-icons/bs";
import { CgWebsite } from "react-icons/cg";
import type { CardAction, Project } from "../../data/types";

/** The GitHub action, then the Demo action only when the project has a demo address. */
export function projectActions(project: Project): CardAction[] {
  const actions: CardAction[] = [
    { label: "GitHub", href: project.repoUrl, icon: BsGithub },
  ];
  if (project.demoUrl) {
    actions.push({ label: "Demo", href: project.demoUrl, icon: CgWebsite });
  }
  return actions;
}
