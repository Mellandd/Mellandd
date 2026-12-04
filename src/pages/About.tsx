import { Mail, Github, Twitter, Linkedin, BookOpen, MapPin, IdCard } from "lucide-react";
import { SectionWrapper } from "@/components/SectionWrapper";
import { CvActions } from "@/components/CvActions";
import { profile } from "@/data/profile";
import { papers } from "@/data/papers";
import { projects } from "@/data/projects";
import { courses } from "@/data/teaching";

const About = () => {
  const socialLinks = [
    { icon: Mail, href: `mailto:${profile.social.email}`, label: "Email", username: profile.social.email },
    { icon: Github, href: profile.social.github, label: "GitHub", username: "@Mellandd" },
    { icon: BookOpen, href: profile.social.scholar, label: "Google Scholar", username: "Scholar Profile" },
    { icon: IdCard, href: profile.social.orcid, label: "ORCID", username: profile.social.orcid?.replace("https://orcid.org/", "") },
    { icon: Twitter, href: profile.social.twitter, label: "Twitter", username: "@username" },
    { icon: Linkedin, href: profile.social.linkedin, label: "LinkedIn", username: "jose-luis-mellina" },
  ].filter((link) => !!link.href);

  // Counted from the site's own data, so they stay true as it grows.
  const stats = [
    { value: String(papers.length), label: "Publications" },
    { value: String(projects.length), label: "Projects" },
    { value: String(courses.length), label: "Courses TA’d" },
    { value: "3+", label: "Years PhD" },
  ];

  return (
    <div className="page">
      <div className="container">
        <SectionWrapper className="page-head">
          <h1>About me</h1>
          <p className="lead">{profile.tagline}</p>
        </SectionWrapper>

        <div className="with-rail">
          <aside className="with-rail__rail" aria-label="Profile and contact">
            <img
              src={`${import.meta.env.BASE_URL}profile.jpg`}
              alt={profile.name}
              width={1024}
              height={1024}
              className="about-portrait"
            />
            <div className="about-id">
              <h2>{profile.name}</h2>
              <p>{profile.title.replace(" · ", ", ")}</p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                {profile.affiliation.department}, {profile.affiliation.university}
              </p>
            </div>

            <div>
              <h2 className="visually-hidden">Curriculum vitae</h2>
              <CvActions compact />
            </div>

            <div>
              <h2 className="visually-hidden">Get in touch</h2>
              <ul className="contact-list">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href!.startsWith("mailto") ? undefined : "_blank"}
                      rel={link.href!.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    >
                      <link.icon aria-hidden="true" />
                      <span>{link.label}</span>
                      <small>{link.username}</small>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="with-rail__main">
            <SectionWrapper className="prose">
              {profile.bio.split("\n\n").map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </SectionWrapper>

            <SectionWrapper className="block">
              <h2>AI expertise</h2>
              <dl className="areas">
                {profile.expertise.map((item) => (
                  <div key={item.area}>
                    <dt>{item.area}</dt>
                    <dd>{item.description}</dd>
                    <dd>{item.topics.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </SectionWrapper>

            <SectionWrapper className="block">
              <h2>Education</h2>
              <ul className="rows">
                {profile.education.map((edu, index) => (
                  <li key={index}>
                    <article className="row">
                      <p className="row__when">{edu.years.replace(/\s*-\s*/, " to ")}</p>
                      <div className="row__main">
                        <h3>{edu.degree}</h3>
                        <p>{edu.institution}</p>
                      </div>
                      <div className="row__side">
                        {edu.focus && <span className="row__role">Focus: {edu.focus}</span>}
                        {edu.honors && <span>{edu.honors}</span>}
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            </SectionWrapper>

            <SectionWrapper className="block">
              <h2>Core research areas</h2>
              <ul className="interest-list">
                {profile.researchInterests.map((interest) => (
                  <li key={interest}>{interest}</li>
                ))}
              </ul>
            </SectionWrapper>

            <SectionWrapper className="block">
              <h2>Quick stats</h2>
              <dl className="stats">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
            </SectionWrapper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
