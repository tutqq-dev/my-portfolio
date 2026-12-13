import { Col } from "react-bootstrap";
import type { TechEntry } from "../data/types";

export interface IconGridProps {
  entries: TechEntry[];
}

/** One column per entry, showing the icon with its name under it; render inside a Bootstrap `Row`. */
export function IconGrid({ entries }: IconGridProps) {
  return (
    <>
      {entries.map(({ name, icon: Icon }) => (
        <Col
          key={name}
          xs={4}
          md={2}
          className="tech-icons"
          role="img"
          aria-label={name}
        >
          <Icon aria-hidden="true" focusable="false" />
          <span className="tech-name">{name}</span>
        </Col>
      ))}
    </>
  );
}
