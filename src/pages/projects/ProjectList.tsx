import { Col, Row } from "react-bootstrap";
import { ContentCard } from "../../components/ContentCard";
import type { Project } from "../../data/types";
import { projectActions } from "./projectActions";

export interface ProjectListProps {
  projects: Project[];
}

/** One card for each project, in order, two per row at `md` and up. */
export function ProjectList({ projects }: ProjectListProps) {
  return (
    <Row className="project-card-row">
      {projects.map((project) => (
        <Col md={6} className="project-card-col" key={project.title}>
          <ContentCard
            image={project.image}
            imageAlt={project.imageAlt}
            title={project.title}
            description={project.description}
            actions={projectActions(project)}
            headingLevel={2}
          />
        </Col>
      ))}
    </Row>
  );
}
