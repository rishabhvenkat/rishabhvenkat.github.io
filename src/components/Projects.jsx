import React from "react";
import { Carousel } from "react-bootstrap";
import FolderOpenRoundedIcon from "@mui/icons-material/FolderOpenRounded";
import FadeInSection from "./FadeInSection";
import ExternalLinks from "./ExternalLinks";
import { profile, projects, spotlightProjects } from "../data";
import "../styles/Projects.css";

function Card({ p, image }) {
  return (
    <div className={`projects-card${p.bg ? " has-bg" : ""}`}>
      {p.bg && <div className="card-bg" style={{ backgroundImage: `url(${p.bg})` }} aria-hidden="true" />}
      <div className="card-header">
        <div className="folder-icon">
          <FolderOpenRoundedIcon sx={{ fontSize: 35 }} />
        </div>
        <ExternalLinks github={p.github} open={p.open} />
      </div>
      <div className="card-title">{p.title}</div>
      {image && (
        <div className="spotlight-mobile-image">
          <img src={p.image} alt={p.title} />
        </div>
      )}
      <div className="card-desc">{p.desc}</div>
      <div className="card-tech">{p.techStack}</div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-header">
        <span className="section-title">/ software</span>
        <a href={profile.github} className="explore-link" target="_blank" rel="noreferrer">
          View all projects
        </a>
      </div>

      <div className="spotlight-projects-desktop">
        <Carousel interval={null}>
          {spotlightProjects.map((p) => (
            <Carousel.Item key={p.title}>
              <img className="d-block w-100" src={p.image} alt={p.title} />
              <Carousel.Caption>
                <h3>{p.title}</h3>
                <div>
                  {p.desc}
                  <div className="techStack">{p.techStack}</div>
                </div>
                <ExternalLinks github={p.github} open={p.open} />
              </Carousel.Caption>
            </Carousel.Item>
          ))}
        </Carousel>
      </div>

      <div className="spotlight-projects-mobile">
        {spotlightProjects.map((p, i) => (
          <FadeInSection key={p.title} delay={`${(i + 1) * 100}ms`}>
            <Card p={p} image />
          </FadeInSection>
        ))}
      </div>

      <ul className="projects-grid">
        {projects.map((p, i) => (
          <FadeInSection key={p.title} delay={`${(i + 1) * 100}ms`}>
            <li>
              <Card p={p} />
            </li>
          </FadeInSection>
        ))}
      </ul>
    </section>
  );
}
