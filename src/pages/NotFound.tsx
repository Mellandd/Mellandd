import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="page">
      <div className="container page-head">
        <h1>404</h1>
        <div className="lead">
          <p>Page not found.</p>
          <p className="hero__actions" style={{ marginTop: "var(--space-lg)" }}>
            <Link to="/" className="btn">
              Return to Home
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
