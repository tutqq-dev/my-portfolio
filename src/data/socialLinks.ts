import { AiFillFacebook, AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { site } from "../config/site";
import type { SocialLink } from "./types";

// Annex B section 2.3, in order.
export const socialLinks: SocialLink[] = [
  { name: "GitHub", url: site.social.github, icon: AiFillGithub },
  { name: "Facebook", url: site.social.facebook, icon: AiFillFacebook },
  { name: "LinkedIn", url: site.social.linkedin, icon: FaLinkedinIn },
];
