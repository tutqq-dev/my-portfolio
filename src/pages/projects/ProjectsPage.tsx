import { Container } from "react-bootstrap";
import { PageSection } from "../../components/PageSection";
import { projects } from "../../data/projects";
import { ProjectList } from "./ProjectList";

/** Heading, intro line, and the project cards. */
export function ProjectsPage() {
  return (
    <PageSection className="project-section">
      <Container>
        <h1 className="project-heading">
          My Study <strong className="purple">Projects</strong>
        </h1>
        <p>
          My company projects are private, so I can't share them here. These are
          projects I studied recently.
        </p>
        <ProjectList projects={projects} />
      </Container>
    </PageSection>
  );
}
