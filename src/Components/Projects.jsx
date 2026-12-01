import { projects, translations } from "../Data/data.js";
import "./Projects.css";
import {
  FaGithub,
  FaCheckCircle,
  FaClock,
  FaLock,
  FaExternalLinkAlt,
} from "react-icons/fa";

export default function Projects({ lang }) {
  const t = translations[lang].projects;

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "finished":
        return (
          <FaCheckCircle className="status-icon finished" title="Finished" />
        );
      case "working":
      case "ongoing":
        return <FaClock className="status-icon ongoing" title="In Progress" />;
      case "not-started":
      case "future":
        return <FaLock className="status-icon future" title="Not Started" />;
      default:
        return null;
    }
  };

  return (
    <section className="projects-section" id="projects">
      <div className="projects-header">
        <h2 className="projects-title">{t.title}</h2>
        <p className="projects-subtitle">{t.subtitle}</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <div className="project-card-header">
              <h3 className="project-card-title">{project.title[lang]}</h3>

              <div className="project-icons-container">
                {getStatusIcon(project.status)}
                {project.egLink && (
                  <FaExternalLinkAlt
                    className="project-icon"
                    style={{ cursor: "pointer" }}
                    title="Live Demo"
                    onClick={() => window.open(project.egLink, "_blank")}
                  />
                )}
                <FaGithub
                  className="project-icon"
                  style={{ cursor: "pointer" }}
                  title="GitHub Repository"
                  onClick={() => window.open(project.ghLink, "_blank")}
                />
              </div>
            </div>

            <p className="project-description">{project.description[lang]}</p>

            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="project-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
