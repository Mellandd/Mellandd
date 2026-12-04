import { Link } from "react-router-dom";
import { ExternalLink, Github, FileText } from "lucide-react";
import { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

/** A link to "#paper-id" points at that paper's row on the publications page. */
const paperHref = (href: string) => (href.startsWith("#") ? `/papers${href}` : href);

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const repoLabel = project.links.github?.includes("github.com") ? "GitHub" : "Project page";

  return (
    <article className="project">
      <div className="project__lead">
        <h3 className="project__title">{project.title}</h3>
        <p className="project__desc">{project.longDescription || project.description}</p>
      </div>

      <div className="project__meta">

      {(project.role || project.duration || project.funding || project.partners) && (
        <dl className="project__facts">
          {project.role && (
            <>
              <dt>Role</dt>
              <dd>
                {project.role}
                {project.duration && ` (${project.duration})`}
              </dd>
            </>
          )}
          {project.funding && (
            <>
              <dt>Funding</dt>
              <dd>{project.funding}</dd>
            </>
          )}
          {project.partners && (
            <>
              <dt>Partners</dt>
              <dd>{project.partners.join(", ")}</dd>
            </>
          )}
        </dl>
      )}

      <ul className="tag-list" aria-label="Methods and tools">
        {project.technologies.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>

      {(project.links.demo || project.links.github || project.links.paper) && (
        <div className="project__links">
          {project.links.demo && (
            <a className="btn paper__link" href={project.links.demo} target="_blank" rel="noopener noreferrer">
              <ExternalLink aria-hidden="true" />
              Live Demo
            </a>
          )}
          {project.links.github && (
            <a className="btn btn--quiet paper__link" href={project.links.github} target="_blank" rel="noopener noreferrer">
              <Github aria-hidden="true" />
              {repoLabel}
            </a>
          )}
          {project.links.paper && (
            <Link className="btn btn--quiet paper__link" to={paperHref(project.links.paper)}>
              <FileText aria-hidden="true" />
              Paper
            </Link>
          )}
        </div>
      )}
      </div>
    </article>
  );
};
