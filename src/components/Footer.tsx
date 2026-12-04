import { Github, Mail, Twitter, Linkedin, BookOpen, IdCard } from "lucide-react";
import { profile } from "@/data/profile";

export const Footer = () => {
  const socialLinks = [
    { icon: Mail, href: `mailto:${profile.social.email}`, label: "Email" },
    { icon: Github, href: profile.social.github, label: "GitHub" },
    { icon: BookOpen, href: profile.social.scholar, label: "Google Scholar" },
    { icon: IdCard, href: profile.social.orcid, label: "ORCID" },
    { icon: Twitter, href: profile.social.twitter, label: "Twitter" },
    { icon: Linkedin, href: profile.social.linkedin, label: "LinkedIn" },
  ].filter((link) => !!link.href);

  return (
    <footer className="site-foot" id="contact">
      <div className="container">
        <p className="prompt site-foot__prompt" aria-hidden="true">
          mail
        </p>
        <a className="site-foot__mail" href={`mailto:${profile.social.email}`}>
          {profile.social.email}
        </a>

        <div className="site-foot__row">
          <ul className="site-foot__links">
            {socialLinks.filter((link) => link.label !== "Email").map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href!.startsWith("mailto") ? undefined : "_blank"}
                  rel={link.href!.startsWith("mailto") ? undefined : "noopener noreferrer"}
                >
                  <link.icon aria-hidden="true" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <p className="site-foot__colophon">
            © {new Date().getFullYear()} {profile.name}, {profile.affiliation.department}, {profile.affiliation.university}
          </p>
        </div>
      </div>
    </footer>
  );
};
