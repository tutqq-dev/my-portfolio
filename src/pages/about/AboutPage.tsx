import { Col, Container, Row } from "react-bootstrap";
import { IconGrid } from "../../components/IconGrid";
import { PageSection } from "../../components/PageSection";
import { certifications } from "../../data/certifications";
import { aboutImage } from "../../data/images";
import { skills } from "../../data/skills";
import { tools } from "../../data/tools";
import { AboutCard } from "./AboutCard";
import { CertificationList } from "./CertificationList";
import { GithubCalendar } from "./GithubCalendar";

/** The About page (Annex B section 4). */
export function AboutPage() {
  return (
    <PageSection className="about-section">
      <Container>
        <Row className="about-intro-row">
          <Col md={7} className="about-text-col">
            <h1 className="about-heading">
              Know Who <b className="purple">I'M</b>
            </h1>
            <AboutCard />
          </Col>
          <Col md={5} className="about-img">
            <img
              src={aboutImage.src}
              width={aboutImage.width}
              height={aboutImage.height}
              alt="Illustration of a laptop"
              className="img-fluid"
            />
          </Col>
        </Row>
        <h2 className="about-heading">
          Professional <b className="purple">Skillset</b>
        </h2>
        <Row className="about-icon-row">
          <IconGrid entries={skills} />
        </Row>
        <h2 className="about-heading">
          <b className="purple">Tools</b> I use
        </h2>
        <Row className="about-icon-row">
          <IconGrid entries={tools} />
        </Row>
        <h2 className="about-heading">
          My <b className="purple">Certifications</b>
        </h2>
        <Row className="about-cert-row">
          <CertificationList certifications={certifications} />
        </Row>
        <h2 className="about-heading">
          Days I <b className="purple">Code</b>
        </h2>
        <Row className="about-calendar-row">
          <GithubCalendar />
        </Row>
      </Container>
    </PageSection>
  );
}
