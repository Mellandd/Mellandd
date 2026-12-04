import { SectionWrapper } from "@/components/SectionWrapper";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";

const Projects = () => {
  const researchProjects = projects.filter((p) => p.category === "research");
  const softwareProjects = projects.filter((p) => p.category === "software");

  return (
    <div className="page">
      <div className="container">
        <SectionWrapper className="page-head">
          <h1>Projects</h1>
          <p className="lead">
            Applied AI research and research software spanning graph learning, reliable machine learning,
            recommendation, and high-performance computing.
          </p>
        </SectionWrapper>

        {researchProjects.length > 0 && (
          <SectionWrapper className="block">
            <h2>Research projects</h2>
            <ul className="project-rows">
              {researchProjects.map((project) => (
                <li key={project.id}>
                  <ProjectCard project={project} />
                </li>
              ))}
            </ul>
          </SectionWrapper>
        )}

        {softwareProjects.length > 0 && (
          <SectionWrapper className="block">
            <h2>Software &amp; tools</h2>
            <ul className="project-rows">
              {softwareProjects.map((project) => (
                <li key={project.id}>
                  <ProjectCard project={project} />
                </li>
              ))}
            </ul>
          </SectionWrapper>
        )}
      </div>
    </div>
  );
};

export default Projects;
