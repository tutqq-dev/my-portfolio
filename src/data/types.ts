import type { IconType } from "react-icons";
import type { RoutePath } from "../routes";

export interface ImageAsset {
  src: string; // URL produced by the bundler
  width: number; // intrinsic pixels
  height: number;
}

export type NavigationEntry =
  | { label: string; icon: IconType; to: RoutePath } // same tab
  | { label: string; icon: IconType; href: string }; // new tab

export interface Project {
  title: string;
  description: string;
  image: ImageAsset;
  imageAlt: string;
  repoUrl: string;
  demoUrl?: string;
}

export interface Certification {
  title: string;
  image: ImageAsset;
  credentialUrl: string;
}

export interface TechEntry {
  name: string;
  icon: IconType;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: IconType;
}

export interface CardAction {
  label: string;
  href: string;
  icon?: IconType;
  /** Full name for assistive technology when the visible label alone is ambiguous. Must contain the label. */
  ariaLabel?: string;
}
