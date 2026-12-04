import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { blogPosts } from "@/data/blog";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="page">
        <div className="container empty">
          <h1>Post not found</h1>
          <Link className="btn btn--quiet" to="/blog">
            <ArrowLeft aria-hidden="true" />
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="page">
      <div className="container">
        <Link to="/blog" className="link meta">
          Back to all posts
        </Link>

        {/* Header */}
        <header className="page-head" style={{ paddingTop: "var(--space-xl)" }}>
          <h1 className="display-s">{post.title}</h1>
          <p className="lead">
            <time dateTime={post.date}>{formattedDate}</time>
            <br />
            {post.category}
            {post.tags && <>, {post.tags.join(", ")}</>}
          </p>
        </header>

        {/* Content */}
        <article className="post-body">
          {post.content.split("\n\n").map((paragraph, index) => {
            // Handle headers
            if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
              return (
                <h3 key={index}>
                  {paragraph.replace(/\*\*/g, "")}
                </h3>
              );
            }

            // Handle lists
            if (paragraph.includes("\n- ")) {
              const [intro, ...items] = paragraph.split("\n- ");
              return (
                <div key={index}>
                  {intro && <p>{intro}</p>}
                  <ul>
                    {items.map((item, i) => (
                      <li key={i}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            }

            // Handle numbered lists
            if (/^\d+\./.test(paragraph)) {
              const items = paragraph.split(/\n(?=\d+\.)/).filter(Boolean);
              return (
                <ol key={index}>
                  {items.map((item, i) => (
                    <li key={i}>
                      {item.replace(/^\d+\.\s*/, "").replace(/\*\*/g, "")}
                    </li>
                  ))}
                </ol>
              );
            }

            // Regular paragraph
            return (
              <p key={index}>
                {paragraph}
              </p>
            );
          })}
        </article>

        {/* Navigation */}
        <div className="site-foot__row">
          <Link className="btn btn--quiet" to="/blog">
            <ArrowLeft aria-hidden="true" />
            Back to all posts
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;
