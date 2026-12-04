import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { blogPosts } from "@/data/blog";
import { publicAssetUrl } from "@/lib/public-assets";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Publications", path: "/papers" },
  { label: "Projects", path: "/projects" },
  { label: "Teaching", path: "/teaching" },
  { label: "Activities", path: "/activities" },
  ...(blogPosts.length > 0 ? [{ label: "Blog", path: "/blog" }] : []),
  { label: "About", path: "/about" },
];

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const cvUrl = publicAssetUrl(profile.cv.path);

  // Close the sheet whenever the route changes.
  useEffect(() => setIsOpen(false), [location.pathname]);

  // A new page starts at its top, or at the row its address names (/papers#go3).
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
      return;
    }
    const id = decodeURIComponent(location.hash.slice(1));
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  const isCurrent = (path: string) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <header className="site-nav">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="container">
        <nav className="site-nav__pill" aria-label="Primary">
          <Link to="/" className="wordmark" aria-label={`${profile.name}, home`}>
            <span className="wordmark__br" aria-hidden="true">&lt;</span>
            {profile.initials}
            <span className="wordmark__br" aria-hidden="true">/&gt;</span>
          </Link>

          <ul className="site-nav__links">
            {navItems
              .filter((item) => item.path !== "/")
              .map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="site-nav__link"
                    aria-current={isCurrent(item.path) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
          </ul>

          <a className="btn btn--quiet site-nav__cv" href={cvUrl} target="_blank" rel="noopener noreferrer">
            CV
          </a>

          <button
            type="button"
            className="site-nav__toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            aria-controls="site-nav-sheet"
          >
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </nav>

        {isOpen && (
          <div className="site-nav__sheet" id="site-nav-sheet">
            <ul>
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className="site-nav__link"
                    aria-current={isCurrent(item.path) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a className="site-nav__link" href={cvUrl} target="_blank" rel="noopener noreferrer">
                  CV
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};
