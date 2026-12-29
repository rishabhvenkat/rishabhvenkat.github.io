import React from "react";
import { Link, useParams } from "react-router-dom";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import FadeInSection from "./FadeInSection";
import { hardwareProjects } from "../data";
import "../styles/ProjectLog.css";

function Block({ block }) {
  switch (block.type) {
    case "image":
      return <img className="log-image" src={block.value} alt="" loading="lazy" />;
    case "tip":
      return (
        <div className="log-tip">
          <span className="log-tip-label">tip</span>
          {block.value}
        </div>
      );
    case "list":
      return (
        <div className="log-list">
          {block.title && <div className="log-list-title">{block.title}</div>}
          <ul>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      );
    default:
      return <p className="log-text">{block.value}</p>;
  }
}

export default function ProjectLog() {
  const { projectId } = useParams();
  const project = hardwareProjects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="project-log-page">
        <Link to="/#hardware-projects" className="back-button">
          <ArrowBackRoundedIcon /> back
        </Link>
        <h1 className="project-log-title">Project not found</h1>
      </div>
    );
  }

  const { log } = project;
  return (
    <div className="project-log-page">
      <div className="section-header">
        <Link to="/#hardware-projects" className="back-button" aria-label="Back to hardware">
          <ArrowBackRoundedIcon />
        </Link>
        <span className="section-title">/ hardware / {project.title.toLowerCase()}</span>
      </div>

      <FadeInSection>
        <header className="project-log-header">
          <h1 className="project-log-title">{log.title}</h1>
          <div className="project-log-date">{log.date}</div>
          <p className="project-log-description">{log.description}</p>
          {log.image && (
            <figure className="project-log-hero-wrapper">
              <div className="project-log-hero-container">
                <img className="project-log-hero" src={log.image} alt={project.title} />
              </div>
              {log.caption && <figcaption className="project-log-hero-caption">{log.caption}</figcaption>}
            </figure>
          )}
        </header>
      </FadeInSection>

      {log.steps.map((step) => (
        <FadeInSection key={step.title}>
          <section className="log-step">
            <h2 className="log-step-title">{step.title}</h2>
            {step.content.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </section>
        </FadeInSection>
      ))}

      <Link to="/#hardware-projects" className="log-back-bottom">
        ← back to all projects
      </Link>
    </div>
  );
}
