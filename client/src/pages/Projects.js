import React from 'react';
import Projects from '../components/Projects';
import '../styles/projects-page.css';

const ProjectsPage = () => {
  return (
    <div className="projects-page">
      <div className="page-header">
        <h1>My Projects</h1>
        <p>Explore the projects I've built and the technologies I've used</p>
      </div>
      <Projects />
    </div>
  );
};

export default ProjectsPage;
