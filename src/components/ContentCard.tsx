import type { CardAction, ImageAsset } from "../data/types";
import { ExternalButton } from "./ExternalButton";

export interface ContentCardProps {
  image: ImageAsset;
  imageAlt: string;
  title: string;
  description?: string;
  actions: CardAction[];
  headingLevel: 2 | 3;
}

/** Card with a lazy image, an accent title, an optional description, and one button per action. */
export function ContentCard({
  image,
  imageAlt,
  title,
  description,
  actions,
  headingLevel,
}: ContentCardProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="card project-card">
      <img
        className="card-img-top"
        src={image.src}
        width={image.width}
        height={image.height}
        alt={imageAlt}
        loading="lazy"
      />
      <div className="card-body">
        <Heading className="card-title purple">{title}</Heading>
        {description ? (
          <p className="card-text project-card-text">{description}</p>
        ) : null}
        <div className="project-card-actions">
          {actions.map(({ label, href, icon: Icon, ariaLabel }) => (
            <ExternalButton
              key={`${label}|${href}`}
              href={href}
              ariaLabel={ariaLabel}
            >
              {Icon ? <Icon aria-hidden="true" focusable="false" /> : null}
              {Icon ? " " : null}
              {label}
            </ExternalButton>
          ))}
        </div>
      </div>
    </div>
  );
}
