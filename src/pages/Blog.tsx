import { SectionWrapper } from "@/components/SectionWrapper";
import { BlogCard } from "@/components/BlogCard";
import { blogPosts, categories } from "@/data/blog";
import { useState } from "react";

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredPosts = selectedCategory
    ? blogPosts.filter((post) => post.category === selectedCategory)
    : blogPosts;

  return (
    <div className="page">
      <div className="container">
        <SectionWrapper className="page-head">
          <h1>Blog</h1>
          <p className="lead">Research updates, conference talks, tutorials, and news about my academic journey.</p>
        </SectionWrapper>

        <SectionWrapper className="block">
          <div className="filters__chips" role="group" aria-label="Category">
            <button
              type="button"
              onClick={() => setSelectedCategory(null)}
              className="chip"
              aria-pressed={selectedCategory === null}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className="chip"
                aria-pressed={selectedCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
        </SectionWrapper>

        <div className="rows block">
          {filteredPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="empty">
            <p>No posts in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
