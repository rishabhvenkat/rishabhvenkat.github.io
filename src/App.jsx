import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import NavBar from "./components/NavBar";
import GameMode from "./components/GameMode";
import Intro from "./components/Intro";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import HardwareProjects from "./components/HardwareProjects";
import Art from "./components/Art";
import ProjectLog from "./components/ProjectLog";
import Credits from "./components/Credits";
import "./styles/App.css";

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // wait a frame so the section exists after a route change
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  return (
    <div className="App">
      <ScrollManager />
      <NavBar />
      {pathname === "/" && <GameMode />}
      <main id="content">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Intro />
                <About />
                <Experience />
                <Projects />
                <HardwareProjects />
                <Art />
              </>
            }
          />
          <Route path="/hardware/:projectId" element={<ProjectLog />} />
        </Routes>
        <Credits />
      </main>
    </div>
  );
}
