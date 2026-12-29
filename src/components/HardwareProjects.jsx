import React from "react";
import { useNavigate } from "react-router-dom";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import FadeInSection from "./FadeInSection";
import { hardwareProjects } from "../data";
import "../styles/Projects.css";
import "../styles/HardwareProjects.css";

export default function HardwareProjects() {
  const navigate = useNavigate();
  return (
    <section id="hardware-projects">
      <div className="section-header">
        <span className="section-title">/ hardware</span>
      </div>
      <ul className="projects-grid">
        {hardwareProjects.map((p, i) => (
          <FadeInSection key={p.id} delay={`${(i + 1) * 100}ms`}>
            <li
              className="projects-card transparent-card"
              role="link"
              tabIndex={0}
              onClick={() => navigate(`/hardware/${p.id}`)}
              onKeyDown={(e) => e.key === "Enter" && navigate(`/hardware/${p.id}`)}
            >
              <div className="project-image-container">
                <img src={p.image} alt={p.title} className="project-image" />
              </div>
              <div className="card-title">{p.title}</div>
              {p.badge && (
                <a
                  href={p.badge.href}
                  target="_blank"
                  rel="noreferrer"
                  className="card-badge-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  {p.badge.text}
                  <OpenInNewRoundedIcon sx={{ fontSize: 12 }} />
                </a>
              )}
              <div className="card-desc">{p.desc}</div>
              <div className="full-log-link">Full project log</div>
              <div className="card-tech">{p.techStack}</div>
            </li>
          </FadeInSection>
        ))}
      </ul>
    </section>
  );
}
