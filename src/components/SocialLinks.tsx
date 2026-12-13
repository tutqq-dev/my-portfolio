import { socialLinks } from "../data/socialLinks";
import { ExternalLink } from "./ExternalLink";

/** One external link per social network, each named by the network. */
export function SocialLinks() {
  return (
    <ul className="home-about-social-links">
      {socialLinks.map(({ name, url, icon: Icon }) => (
        <li key={name} className="social-icons">
          <ExternalLink
            href={url}
            aria-label={name}
            className="home-social-icons"
          >
            <Icon aria-hidden="true" focusable="false" />
          </ExternalLink>
        </li>
      ))}
    </ul>
  );
}
