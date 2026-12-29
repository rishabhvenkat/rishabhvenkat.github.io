import React from "react";
import GitHubIcon from "@mui/icons-material/GitHub";
import OpenInBrowserIcon from "@mui/icons-material/OpenInBrowser";

export default function ExternalLinks({ github, open }) {
  return (
    <span className="external-links">
      {github && (
        <a className="github-icon" href={github} target="_blank" rel="noreferrer" aria-label="Source code">
          <GitHubIcon sx={{ fontSize: 20, color: "inherit" }} />
        </a>
      )}
      {open && (
        <a className="open-icon" href={open} target="_blank" rel="noreferrer" aria-label="Live site">
          <OpenInBrowserIcon sx={{ fontSize: 25, color: "inherit" }} />
        </a>
      )}
    </span>
  );
}
