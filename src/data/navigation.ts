import {
  AiOutlineFundProjectionScreen,
  AiOutlineHome,
  AiOutlineUser,
} from "react-icons/ai";
import { CgFileDocument } from "react-icons/cg";
import { ImBlog } from "react-icons/im";
import { site } from "../config/site";
import { ROUTES } from "../routes";
import type { NavigationEntry } from "./types";

// Annex B section 2.1, entries 1 to 5, in order.
export const navigation: NavigationEntry[] = [
  { label: "Home", icon: AiOutlineHome, to: ROUTES.home },
  { label: "About", icon: AiOutlineUser, to: ROUTES.about },
  {
    label: "Projects",
    icon: AiOutlineFundProjectionScreen,
    to: ROUTES.projects,
  },
  { label: "Resume", icon: CgFileDocument, to: ROUTES.resume },
  { label: "Blogs", icon: ImBlog, href: site.blogUrl },
];
