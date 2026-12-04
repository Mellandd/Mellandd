import { Link } from "react-router-dom";
import { BlogPost } from "@/data/blog";

interface BlogCardProps {
  post: BlogPost;
}

export const BlogCard = ({ post }: BlogCardProps) => {
  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="row">
      <p className="row__when">
        <time dateTime={post.date}>{formattedDate}</time>
      </p>
      <div className="row__main">
        <h3>
          <Link className="link" to={`/blog/${post.slug}`}>
            {post.title}
          </Link>
        </h3>
        <p>{post.excerpt}</p>
      </div>
      <div className="row__side">
        <span className="row__role">{post.category}</span>
        {post.tags && <span>{post.tags.join(", ")}</span>}
      </div>
    </article>
  );
};
