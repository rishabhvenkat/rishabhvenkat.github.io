import React, { useState } from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { profile } from "../data";
import "../styles/NavBar.css";

const sections = [
  ["intro", "Home"],
  ["about", "About"],
  ["experience", "Experience"],
  ["projects", "Software"],
  ["hardware-projects", "Hardware"],
  ["art", "Art"],
];

export default function NavBar() {
  const [expanded, setExpanded] = useState(false);
  const close = () => setExpanded(false);

  return (
    <Navbar fixed="top" expand="lg" className="navbar" data-bs-theme="dark" expanded={expanded} onToggle={setExpanded}>
      <Container fluid className="nav-container">
        <Navbar.Brand href="/">{profile.fullName}</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto">
            {sections.map(([id, label]) => (
              <Nav.Link key={id} href={`/#${id}`} onClick={close}>
                {label}
              </Nav.Link>
            ))}
          </Nav>
          <Nav className="ms-auto nav-icons">
            <Nav.Link href={`mailto:${profile.email}`} aria-label="Email">
              <EmailRoundedIcon style={{ fontSize: 20 }} />
            </Nav.Link>
            <Nav.Link href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitHubIcon style={{ fontSize: 19 }} />
            </Nav.Link>
            <Nav.Link href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedInIcon style={{ fontSize: 21 }} />
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
