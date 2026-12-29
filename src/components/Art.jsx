import React from "react";
import FadeInSection from "./FadeInSection";
import { art } from "../data";
import "../styles/Art.css";

export default function Art() {
  return (
    <section id="art">
      <div className="section-header">
        <span className="section-title">/ art</span>
        {art.collectionLink && (
          <a href={art.collectionLink} className="explore-link" target="_blank" rel="noreferrer">
            Explore collection
          </a>
        )}
      </div>
      <FadeInSection delay="200ms">
        <p className="art-description">{art.description}</p>
      </FadeInSection>
      <div className="art-grid">
        {art.pieces.map((piece, i) => (
          <FadeInSection key={piece.src} delay={`${(i + 1) * 100}ms`}>
            <div className="art-card">
              <img src={piece.src} alt={piece.title} className="art-image" loading="lazy" />
            </div>
          </FadeInSection>
        ))}
      </div>
    </section>
  );
}
