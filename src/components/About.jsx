import React from "react";
import FadeInSection from "./FadeInSection";
import { about, profile } from "../data";
import "../styles/About.css";

export default function About() {
  return (
    <section id="about">
      <FadeInSection>
        <div className="section-header">
          <span className="section-title">/ about me</span>
        </div>
        <div className="about-content">
          <div className="about-description">
            <p dangerouslySetInnerHTML={{ __html: about.paragraphOne }} />
            Here are some technologies I have been working with:
            <ul className="tech-stack">
              {about.techStack.map((t, i) => (
                <FadeInSection key={t} delay={`${(i + 1) * 100}ms`}>
                  <li>{t}</li>
                </FadeInSection>
              ))}
            </ul>
            <p dangerouslySetInnerHTML={{ __html: about.paragraphTwo }} />
          </div>
          <div className="about-image">
            <img alt={profile.fullName} src={profile.photo} />
          </div>
        </div>
      </FadeInSection>
    </section>
  );
}
