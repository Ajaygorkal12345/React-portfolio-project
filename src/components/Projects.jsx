import React from "react";

const Projects = () => {
  const projects = [
    {
      title: "Project One",
      description: "A React project for showcasing my skills",
      link: "#"
    },
    {
      title: "Project Two",
      description: "Another project using React and APIs",
      link: "#"
    },
    {
      title: "Project Three",
      description: "Portfolio project built with React",
      link: "#"
    },
  ];

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-list">
        {projects.map((project, index) => (
          <div key={index} className="project-item">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer">View Project</a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
