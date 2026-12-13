import { Container, Row } from "react-bootstrap";
// Roboto is the font of the generated PDF. It loads with this page only.
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import { PageSection } from "../../components/PageSection";
import { DownloadRow } from "./DownloadRow";
import { ResumeMarkdown } from "./ResumeMarkdown";
import { resumeMarkdown } from "./resumeSource";

/** The Résumé page: download button, the résumé as markdown, download button. */
export function ResumePage() {
  return (
    <PageSection className="resume-section">
      <Container className="resume-content">
        <h1 className="visually-hidden">Résumé</h1>
        <DownloadRow markdown={resumeMarkdown} />
        <Row className="resume-preview-row justify-content-center">
          <ResumeMarkdown markdown={resumeMarkdown} />
        </Row>
        <DownloadRow markdown={resumeMarkdown} />
      </Container>
    </PageSection>
  );
}
