import React, { useState } from "react";
import { Tabs, Tab, Box, useMediaQuery } from "@mui/material";
import FadeInSection from "./FadeInSection";
import { experience } from "../data";
import "../styles/Experience.css";

export default function Experience() {
  const [value, setValue] = useState(0);
  const isMobile = useMediaQuery("(max-width: 900px)");
  const job = experience[value];

  return (
    <section id="experience">
      <FadeInSection>
        <div className="section-header">
          <span className="section-title">/ experience</span>
        </div>
        <Box sx={{ display: "flex", flexDirection: isMobile ? "column" : "row", minHeight: 300 }}>
          <Tabs
            orientation={isMobile ? "horizontal" : "vertical"}
            variant="scrollable"
            scrollButtons="auto"
            value={value}
            onChange={(_, v) => setValue(v)}
            sx={{
              borderRight: isMobile ? 0 : 1,
              borderBottom: isMobile ? 1 : 0,
              borderColor: "var(--lightest-navy)",
              flexShrink: 0,
              "& .MuiTabs-indicator": { backgroundColor: "var(--green-bright)" },
              "& .MuiTabs-scrollButtons": { color: "var(--slate)" },
            }}
          >
            {experience.map((e, i) => (
              <Tab
                key={e.company}
                label={e.company}
                id={`job-tab-${i}`}
                aria-controls={`job-panel-${i}`}
                disableRipple
                sx={{
                  color: "var(--slate)",
                  fontFamily: "NTR, sans-serif",
                  fontSize: "16px",
                  textTransform: "none",
                  alignItems: isMobile ? "center" : "flex-start",
                  padding: "10px 20px",
                  minWidth: isMobile ? 120 : "auto",
                  "&.Mui-selected": { color: "var(--green-bright)" },
                  "&:hover": { color: "var(--green-bright)", backgroundColor: "var(--green-tint)" },
                }}
              />
            ))}
          </Tabs>
          <div
            role="tabpanel"
            id={`job-panel-${value}`}
            aria-labelledby={`job-tab-${value}`}
            className="job-panel"
            key={value}
          >
            <span className="joblist-job-title">{job.jobTitle} </span>
            <span className="joblist-job-company">{job.company}</span>
            <div className="joblist-duration">{job.duration}</div>
            <ul className="job-description">
              {job.desc.map((d, i) => (
                <FadeInSection key={i} delay={`${(i + 1) * 100}ms`}>
                  <li>{d}</li>
                </FadeInSection>
              ))}
            </ul>
          </div>
        </Box>
      </FadeInSection>
    </section>
  );
}
