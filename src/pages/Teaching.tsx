import { ExternalLink } from "lucide-react";
import { SectionWrapper } from "@/components/SectionWrapper";
import { courses } from "@/data/teaching";

const Teaching = () => {
  // Group courses by year
  const coursesByYear = courses.reduce((acc, course) => {
    const year = course.year;
    if (!acc[year]) acc[year] = [];
    acc[year].push(course);
    return acc;
  }, {} as Record<number, typeof courses>);

  const years = Object.keys(coursesByYear)
    .map(Number)
    .sort((a, b) => b - a);

  return (
    <div className="page">
      <div className="container">
        <SectionWrapper className="page-head">
          <h1>Teaching</h1>
          <p className="lead">
            I’m passionate about teaching and have been involved in various courses as an instructor, teaching
            assistant, and guest lecturer.
          </p>
        </SectionWrapper>

        {years.map((year) => (
          <SectionWrapper key={year} className="block year-group">
            <h2 className="year-group__label">{year}</h2>
            <ul className="rows">
              {coursesByYear[year].map((course) => (
                <li key={course.id}>
                  <article className="row">
                    <p className="row__when">
                      {course.semester} {course.year}
                    </p>
                    <div className="row__main">
                      <h3>{course.title}</h3>
                      <p>{course.description}</p>
                      {course.topics && (
                        <ul className="tag-list" aria-label="Topics">
                          {course.topics.map((topic) => (
                            <li key={topic}>{topic}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <div className="row__side">
                      <span className="row__role">{course.role}</span>
                      <span>
                        Course <span className="figure-text">{course.code}</span>
                      </span>
                      {course.materials && course.materials.length > 0 && (
                        <span className="project__links">
                          {course.materials.map((material) => (
                            <a
                              key={material.label}
                              href={material.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn--quiet paper__link"
                            >
                              <ExternalLink aria-hidden="true" />
                              {material.label}
                            </a>
                          ))}
                        </span>
                      )}
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </SectionWrapper>
        ))}

      </div>
    </div>
  );
};

export default Teaching;
