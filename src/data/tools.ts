import { FaAws, FaRobot } from "react-icons/fa";
import { SiDocker, SiElasticstack, SiKubernetes } from "react-icons/si";
import type { TechEntry } from "./types";

// The tools named in the résumé (src/assets/resume.md), in order.
export const tools: TechEntry[] = [
  { name: "Docker", icon: SiDocker },
  { name: "Kubernetes", icon: SiKubernetes },
  { name: "AWS", icon: FaAws },
  { name: "Elastic Stack", icon: SiElasticstack },
  { name: "Kiro", icon: FaRobot },
];
