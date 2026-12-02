
import React, { useState } from "react";

function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  const projects = [
    {
      number: "01",
      category: "WEB DEVELOPMENT",
      title: "Business Website",
      description:
        "A modern business website concept focused on professional branding and digital presence.",
      icon: "⌘",
      technologies: ["React", "CSS", "JavaScript"],
      details:
        "A responsive website concept designed to present business information, services and contact details through a clean and structured interface.",
      features: [
        "Responsive Layout",
        "Modern User Interface",
        "Navigation and Service Sections",
        "Contact Section"
      ]
    },
    {
      number: "02",
      category: "DATA ANALYTICS",
      title: "Data Insights Dashboard",
      description:
        "A dashboard concept that presents business information through meaningful visual insights.",
      icon: "▥",
      technologies: ["Python", "Pandas", "Data Visualization"],
      details:
        "A data analytics dashboard concept that organizes information into clear visual reports to support better understanding and decision-making.",
      features: [
        "Data Analysis",
        "Visual Reports",
        "Charts and Graphs",
        "Business Insights"
      ]
    },
    {
      number: "03",
      category: "SOFTWARE SOLUTIONS",
      title: "Smart Business Solutions",
      description:
        "A software solution concept designed to organize information and simplify workflows.",
      icon: "◈",
      technologies: ["Python", "Database", "Web Technologies"],
      details:
        "A software solution concept focused on organizing business information and improving everyday workflow management.",
      features: [
        "Structured Data Management",
        "Database Integration",
        "Workflow Organization",
        "User-Friendly Interface"
      ]
    }
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="section-label">OUR WORK</div>

      <h2>
        Ideas Into <span>Impact.</span>
      </h2>

      <p className="projects-intro">
        Discover our technology concepts, creative ideas and digital
        solution capabilities.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.number}>
            <div className="project-top">
              <span>{project.number}</span>
              <span>{project.icon}</span>
            </div>

            <div className="project-preview">
              {project.icon}
            </div>

            <div className="project-details">
              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <button
                className="project-explore"
                onClick={() => setActiveProject(project)}
              >
                Explore Project ↗
              </button>
            </div>
          </div>
        ))}
      </div>

      {activeProject && (
        <div
          className="project-modal"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="project-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="project-modal-close"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
            >
              ×
            </button>

            <span className="project-category">
              {activeProject.category}
            </span>

            <h2>{activeProject.title}</h2>

            <p>{activeProject.details}</p>

            <h3>Technologies</h3>

            <div className="project-tech-list">
              {activeProject.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <h3>Key Features</h3>

            <ul>
              {activeProject.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            <a
              href="#contact"
              onClick={() => setActiveProject(null)}
            >
              Discuss a Project ↗
            </a>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
