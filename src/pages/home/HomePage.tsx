import { Col, Container, Row } from "react-bootstrap";
import Tilt from "react-parallax-tilt";
import Typewriter from "typewriter-effect";
import { PageSection } from "../../components/PageSection";
import { SocialLinks } from "../../components/SocialLinks";
import { site } from "../../config/site";
import { avatarImage, homeMainImage } from "../../data/images";
import { titles } from "../../data/titles";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

/** The Home page: hero section followed by the introduction block. */
export function HomePage() {
  const reducedMotion = usePrefersReducedMotion();
  return (
    <>
      <PageSection className="home-section" id="home">
        <Container className="home-content">
          <Row>
            <Col md={7} className="home-header">
              <h1 className="home-title">
                <span className="heading">
                  Hi There!{" "}
                  <span className="wave" role="img" aria-label="waving hand">
                    👋🏻
                  </span>
                </span>
                <span className="heading-name">
                  I'm{" "}
                  <strong className="main-name">{site.owner.fullName}</strong>
                </span>
                <span className="heading-name">
                  You can call me{" "}
                  <strong className="main-name">{site.owner.nickname}</strong>
                </span>
              </h1>
              <div className="typewriter-box">
                {reducedMotion ? (
                  <span className="Typewriter__wrapper">{titles[0]}</span>
                ) : (
                  <Typewriter
                    options={{
                      strings: [...titles],
                      autoStart: true,
                      loop: true,
                      deleteSpeed: 50,
                    }}
                  />
                )}
              </div>
            </Col>
            <Col md={5} className="home-hero-image">
              <img
                src={homeMainImage.src}
                width={homeMainImage.width}
                height={homeMainImage.height}
                alt="Illustration of a developer working"
                className="img-fluid"
              />
            </Col>
          </Row>
          <div className="home-about-section" id="about">
            <Row>
              <Col md={8} className="home-about-description">
                <h2 className="home-about-title">
                  LET ME <span className="purple">INTRODUCE</span> MYSELF
                </h2>
                <div className="home-about-body">
                  <p>
                    Backend engineer with <b className="purple">6+ years</b> of
                    Java microservices for digital banking and enterprise
                    systems.
                  </p>
                  <p>
                    Today I work at <b className="purple">OCB Bank</b>, in a
                    20-person team that runs{" "}
                    <b className="purple">
                      24 microservices and 2 million transactions per day
                    </b>
                    .
                  </p>
                  <p>
                    Core stack:{" "}
                    <b className="purple">
                      Java 21, Spring Boot 3, Kafka, PostgreSQL, Redis, Docker
                      and Kubernetes on AWS
                    </b>
                    .
                  </p>
                  <p>
                    Strengths:{" "}
                    <b className="purple">
                      event-driven design, resilient integrations, OAuth 2.0
                      security and AI-assisted development with Kiro
                    </b>
                    .
                  </p>
                </div>
              </Col>
              <Col md={4} className="myAvtar">
                <Tilt>
                  <img
                    src={avatarImage.src}
                    width={avatarImage.width}
                    height={avatarImage.height}
                    className="img-fluid"
                    alt={`Avatar of ${site.owner.displayName}`}
                  />
                </Tilt>
              </Col>
            </Row>
            <Row>
              <Col md={12} className="home-about-social">
                <h2>FIND ME ON</h2>
                <p>
                  Feel free to <span className="purple">connect</span> with me
                </p>
                <SocialLinks />
              </Col>
            </Row>
          </div>
        </Container>
      </PageSection>
    </>
  );
}
