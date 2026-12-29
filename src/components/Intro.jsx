import React from "react";
import { TypeAnimation } from "react-type-animation";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import FadeInSection from "./FadeInSection";
import AsciiPortrait from "./AsciiPortrait";
import { profile } from "../data";
import "../styles/Intro.css";

export default function Intro() {
  return (
    <section id="intro">
      <div className="intro-portrait">
        <AsciiPortrait />
      </div>
      <div className="intro-block">
        <h1 className="intro-title">
          {"hi, "}
          <span className="intro-name">
            <TypeAnimation sequence={[profile.firstName]} wrapper="span" cursor={false} repeat={0} />
          </span>
          {" here."}
          <span className="intro-cursor">|</span>
        </h1>
        <FadeInSection>
          <p className="intro-desc">{profile.intro}</p>
          <a href={`mailto:${profile.email}`} className="intro-contact">
            <EmailRoundedIcon /> Say hi!
          </a>
        </FadeInSection>
      </div>
    </section>
  );
}
