import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { formatDate, readTime } from "../utils/helpers";

export default function BlogCard({ blog, index }) {
  const { bookmarks, toggleBookmark } = useApp();
  const saved = bookmarks.includes(blog.id);
  const excerpt = blog.content.replace(/\s+/g, " ").slice(0, 130) + "…";

  return (
    <article className="card" style={{ "--i": Math.min(index, 8) }}>
      <Link to={`/blog/${blog.id}`} className="card-link">
        {blog.imageUrl ? (
          <img
            src={blog.imageUrl}
            alt=""
            loading="lazy"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
        ) : (
          <div className="placeholder">{blog.title[0]}</div>
        )}
        <div className="card-body">
          <span className="pill">{blog.category}</span>
          <h3>{blog.title}</h3>
          <p className="muted">{excerpt}</p>
          <small className="meta">
            <span>{blog.author}</span>
            <span>{formatDate(blog.createdAt)}</span>
            <span>{readTime(blog.content)} min read</span>
          </small>
        </div>
      </Link>
      <button
        className={`save ${saved ? "on" : ""}`}
        onClick={() => toggleBookmark(blog.id)}
        aria-pressed={saved}
        aria-label={saved ? "Remove from saved" : "Save post"}
      >
        {saved ? "★" : "☆"}
      </button>
    </article>
  );
}