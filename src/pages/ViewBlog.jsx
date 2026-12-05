import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getBlog, deleteBlog, errorMessage } from "../api/blogApi";
import { useApp } from "../context/AppContext";
import { formatDate, readTime, getVideo } from "../utils/helpers";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import ConfirmModal from "../components/ConfirmModal";

export default function ViewBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { bookmarks, toggleBookmark } = useApp();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    getBlog(id)
      .then(setBlog)
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteBlog(id);
      if (bookmarks.includes(blog.id)) toggleBookmark(blog.id);
      navigate("/");
    } catch (err) {
      setError(errorMessage(err));
      setConfirm(false);
      setDeleting(false);
    }
  };

  if (loading) return <Loader label="Loading post" />;
  if (!blog)
    return (
      <>
        <ErrorMessage message={error} />
        <Link className="btn ghost" to="/">Back to all posts</Link>
      </>
    );

  const video = getVideo(blog.videoUrl);
  const saved = bookmarks.includes(blog.id);

  return (
    <article className="article">
      <Link to="/" className="back">← All posts</Link>
      <span className="pill">{blog.category}</span>
      <h1>{blog.title}</h1>
      <small className="meta">
        <span>{blog.author}</span>
        <span>{formatDate(blog.createdAt)}</span>
        <span>{readTime(blog.content)} min read</span>
      </small>

      {error && <ErrorMessage message={error} />}

      <div className="row actions">
        <Link className="btn" to={`/edit/${blog.id}`}>Edit</Link>
        <button className="btn ghost" onClick={() => toggleBookmark(blog.id)}>
          {saved ? "★ Saved" : "☆ Save"}
        </button>
        <button className="btn danger ghost" onClick={() => setConfirm(true)}>Delete</button>
      </div>

      {blog.imageUrl && (
        <img className="cover" src={blog.imageUrl} alt="" onError={(e) => (e.currentTarget.style.display = "none")} />
      )}

      <div className="content">
        {blog.content.split(/\n+/).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      {video &&
        (video.type === "embed" ? (
          <iframe className="video" src={video.src} title="Post video" allowFullScreen loading="lazy" />
        ) : (
          <video className="video" src={video.src} controls />
        ))}

      {confirm && (
        <ConfirmModal
          title="Delete this post?"
          text="This removes it for good. You can't undo it."
          confirmLabel="Delete post"
          busy={deleting}
          onConfirm={handleDelete}
          onCancel={() => setConfirm(false)}
        />
      )}
    </article>
  );
}