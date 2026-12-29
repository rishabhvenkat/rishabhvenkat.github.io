import React from "react";
import FadeInSection from "./FadeInSection";
import { profile } from "../data";

export default function Credits() {
  return (
    <FadeInSection>
      <footer id="credits">
        <div>Built and designed by {profile.fullName}.</div>
        <div>All rights reserved. © {new Date().getFullYear()}</div>
      </footer>
    </FadeInSection>
  );
}
