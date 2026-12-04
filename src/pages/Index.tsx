import { Link } from "react-router-dom";
import { ChevronDown, Download } from "lucide-react";
import { SectionWrapper } from "@/components/SectionWrapper";
import { PaperCard } from "@/components/PaperCard";
import { ProjectCard } from "@/components/ProjectCard";
import { BlogCard } from "@/components/BlogCard";
import { TrajectoryGraph } from "@/components/TrajectoryGraph";
import { profile } from "@/data/profile";
import { papers } from "@/data/papers";
import { projects } from "@/data/projects";
import { blogPosts } from "@/data/blog";
import { publicAssetUrl } from "@/lib/public-assets";

// Which publication topics belong to each research line, so a line can open its papers.
const areaTags: Record<string, string[]> = {
  "Language Models": ["Large Language Models", "Contrastive Learning", "Representation Learning"],
  "Graph Learning": ["Graph Neural Networks", "Heterogeneous Graphs", "Knowledge Graphs", "Link Prediction", "Graph-Based Methods", "Network Analysis"],
  "Interpretable AI": ["Explainable AI", "Explainability"],
  "Research Engineering": ["Research Software", "High-Performance Computing", "Rust", "Python"],
};

// GO3's benchmark, as its SoftwareX abstract states it.
const go3Figures = [
  { value: "5×", label: "faster loading than GOATOOLS" },
  { value: "25×", label: "lower memory footprint" },
  { value: "10³×", label: "faster gene comparisons" },
];

const Index = () => {
  const featuredPapers = papers.filter((p) => p.featured).slice(0, 4);
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 2);
  const recentPosts = blogPosts.slice(0, 2);
  const cvUrl = publicAssetUrl(profile.cv.path);

  const scrollToContent = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("featured")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  // GO3, the project with figures, takes the wide column.
  const [wideProject, narrowProject] = [...featuredProjects].sort(
    (a, b) => Number(b.id === "go3-project") - Number(a.id === "go3-project"),
  );

  return (
    <>
      {/* Hero: the name over the trajectory */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container">
          <div className="hero__head">
            <div className="hero__id" data-settle="" style={{ ["--i" as string]: 0 }}>
              <img
                src={`${import.meta.env.BASE_URL}profile.jpg`}
                alt={profile.name}
                width={96}
                height={96}
                className="hero__portrait"
                {...{ fetchpriority: "high" }}
              />
              <h1 id="hero-title">
                Jose Luis
                <br />
                Mellina Andreu
              </h1>
            </div>

            <div className="hero__aside" data-settle="" style={{ ["--i" as string]: 1 }}>
              <p className="lead">
                AI researcher building interpretable learning systems across language, graphs and structured knowledge.
                <span className="cursor" aria-hidden="true" />
              </p>
              <div className="hero__actions">
                <a className="btn" href={cvUrl} download={profile.cv.downloadName}>
                  <Download aria-hidden="true" />
                  Download CV
                </a>
                <Link className="btn btn--quiet" to="/about">
                  About &amp; contact
                </Link>
              </div>
              <p className="meta">
                {profile.affiliation.department}, {profile.affiliation.university}
              </p>
            </div>
          </div>

          <TrajectoryGraph />
        </div>

        <button type="button" onClick={scrollToContent} className="scroll-cue" aria-label="Scroll to content">
          <ChevronDown aria-hidden="true" />
        </button>
      </section>

      {/* Research focus: the lines of work, each opening its papers */}
      <SectionWrapper id="featured" className="section">
        <div className="container grid12 focus">
          <div className="focus__head">
            <h2>Research focus</h2>
            <p className="lead">
              I develop transferable AI methods, from model design and training to interpretation, evaluation, and
              efficient implementation.
            </p>
          </div>

          <ul className="focus__rows">
            {profile.expertise.map((item) => {
              const tags = areaTags[item.area] ?? [];
              const count = papers.filter((p) => p.tags.some((t) => tags.includes(t))).length;
              const query = tags.map((t) => `tag=${encodeURIComponent(t)}`).join("&");
              return (
                <li key={item.area} className="focus__row">
                  <h3>{item.area}</h3>
                  <div>
                    <p>{item.description}</p>
                    <ul className="tag-list" aria-label={`${item.area} topics`}>
                      {item.topics.map((topic) => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                    {count > 0 && (
                      <Link className="link focus__more" to={`/papers?${query}`}>
                        {count === 1 ? "Read the paper" : `Read the ${count} papers`}
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </SectionWrapper>

      {/* Featured publications: an index, the newest leading */}
      <SectionWrapper className="section">
        <div className="container">
          <div className="head">
            <h2>Featured publications</h2>
            <Link className="link head__aside" to="/papers">
              All {papers.length} publications
            </Link>
          </div>
          <ul className="papers">
            {featuredPapers.map((paper, i) => (
              <li key={paper.id}>
                <PaperCard paper={paper} lead={i === 0} />
              </li>
            ))}
          </ul>
        </div>
      </SectionWrapper>

      {/* Featured projects: the software with its numbers, the funded project with its facts */}
      <SectionWrapper className="section section--l">
        <div className="container">
          <div className="head">
            <h2>Featured projects</h2>
            <Link className="link head__aside" to="/projects">
              All {projects.length} projects
            </Link>
          </div>
          <div className="projects-split">
            {wideProject && (
              <div>
                <ProjectCard project={wideProject} />
                {wideProject.id === "go3-project" && (
                  <dl className="figures">
                    {go3Figures.map((f) => (
                      <div key={f.value}>
                        <dt>{f.label}</dt>
                        <dd>{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {wideProject.id === "go3-project" && (
                  <p className="meta figures__note">Best cases reported in the SoftwareX paper.</p>
                )}
              </div>
            )}
            {narrowProject && (
              <div>
                <ProjectCard project={narrowProject} />
              </div>
            )}
          </div>
        </div>
      </SectionWrapper>

      {/* Recent posts, when there are any */}
      {recentPosts.length > 0 && (
        <SectionWrapper className="section">
          <div className="container">
            <div className="head">
              <h2>Recent updates</h2>
              <Link className="link head__aside" to="/blog">
                All posts
              </Link>
            </div>
            <div className="rows">
              {recentPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </SectionWrapper>
      )}
    </>
  );
};

export default Index;
