import { useState } from "react";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { AiFillStar } from "react-icons/ai";
import { CgGitFork } from "react-icons/cg";
import { Link, NavLink } from "react-router";
import { NAVBAR_STICKY_OFFSET_PX } from "../config/constants";
import { site } from "../config/site";
import { navigation } from "../data/navigation";
import { useScrolledPast } from "../hooks/useScrolledPast";
import { ROUTES } from "../routes";
import { ExternalButton } from "./ExternalButton";
import { ExternalLink } from "./ExternalLink";

/** Fixed top bar with the brand, the page entries, and the repository button. */
export function NavigationBar() {
  const [expanded, setExpanded] = useState(false);
  const scrolled = useScrolledPast(NAVBAR_STICKY_OFFSET_PX);
  const collapse = (): void => setExpanded(false);

  return (
    <Navbar
      fixed="top"
      expand="md"
      expanded={expanded}
      onToggle={(next) => setExpanded(next)}
      className={scrolled ? "sticky" : "navbar"}
    >
      <Navbar.Brand
        as={Link}
        to={ROUTES.home}
        className="d-flex"
        onClick={collapse}
      >
        <span className="brand-name">{site.owner.nickname}</span>
      </Navbar.Brand>
      <Navbar.Toggle
        aria-controls="responsive-navbar-nav"
        aria-expanded={expanded}
      >
        <span />
        <span />
        <span />
      </Navbar.Toggle>
      <Navbar.Collapse id="responsive-navbar-nav">
        <Nav className="ms-auto" defaultActiveKey="#home">
          {navigation.map((entry) => {
            const Icon = entry.icon;
            return (
              <Nav.Item key={entry.label}>
                {"to" in entry ? (
                  // NavLink marks the entry of the open page with aria-current="page";
                  // the style sheet draws the underline from that. The class stays
                  // fixed so Bootstrap's dark ".active" colour never applies.
                  <NavLink
                    className={() => "nav-link"}
                    to={entry.to}
                    end={entry.to === ROUTES.home}
                    onClick={collapse}
                  >
                    <Icon className="nav-icon" aria-hidden="true" />{" "}
                    {entry.label}
                  </NavLink>
                ) : (
                  <ExternalLink className="nav-link" href={entry.href}>
                    <Icon className="nav-icon" aria-hidden="true" />{" "}
                    {entry.label}
                  </ExternalLink>
                )}
              </Nav.Item>
            );
          })}
          <Nav.Item className="fork-btn">
            <ExternalButton
              href={site.repositoryUrl}
              className="fork-btn-inner"
              ariaLabel="GitHub repository"
            >
              <CgGitFork className="fork-icon" aria-hidden="true" />
              <AiFillStar className="star-icon" aria-hidden="true" />
            </ExternalButton>
          </Nav.Item>
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
}
