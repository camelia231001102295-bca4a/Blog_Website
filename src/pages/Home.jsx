import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { getBlogs, errorMessage } from "../api/blogApi";
import useLocalStorage from "../hooks/useLocalStorage";
import useDebounce from "../hooks/useDebounce";
import { useApp } from "../context/AppContext";
import BlogCard from "../components/BlogCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";

export default function Home() {
  const [search, setSearch] = useLocalStorage("inkwell-search", "");
  const [savedOnly, setSavedOnly] = useLocalStorage("inkwell-saved-only", false);
  const debounced = useDebounce(search, 400);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { bookmarks } = useApp();

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setBlogs(await getBlogs(debounced.trim()));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [debounced]);

  useEffect(() => {
    load();
  }, [load]);

  const shown = savedOnly ? blogs.filter((b) => bookmarks.includes(b.id)) : blogs;

  return (
    <>
      {savedOnly && (
        <div style={{ marginBottom: "1rem" }}>
          <button className="btn ghost" onClick={() => setSavedOnly(false)}>
            ← All posts
          </button>
        </div>
      )}

      <section className="hero">
        <h1>
          Write it down. <span className="mark">Share it out.</span>
        </h1>
        <p className="muted">Short posts, long ideas. Search by keyword, author or topic.</p>
        <div className="search">
          <span aria-hidden="true">🔍</span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search posts"
            aria-label="Search posts"
          />
        </div>
        <div className="row">
          <button
            className={`chip ${savedOnly ? "on" : ""}`}
            onClick={() => setSavedOnly(!savedOnly)}
            aria-pressed={savedOnly}
          >
            ★ Saved ({bookmarks.length})
          </button>
          {!loading && !error && (
            <span className="muted">
              {shown.length} {shown.length === 1 ? "post" : "posts"}
            </span>
          )}
        </div>
      </section>

      {loading && <Loader />}
      {error && !loading && <ErrorMessage message={error} onRetry={load} />}

      {!loading && !error && shown.length === 0 && (
        <EmptyState
          title={
            debounced
              ? `No posts match "${debounced}"`
              : savedOnly
              ? "Nothing saved yet"
              : "No blogs yet"
          }
          text={
            debounced
              ? "Try a different keyword, or clear the search."
              : savedOnly
              ? "Tap the star on any post to keep it here."
              : "Be the first to publish something."
          }
        >
          {!debounced && !savedOnly && (
            <Link className="btn" to="/add">Write a post</Link>
          )}
          {debounced && (
            <button className="btn" onClick={() => setSearch("")}>Clear search</button>
          )}
          {savedOnly && !debounced && (
            <button className="btn ghost" onClick={() => setSavedOnly(false)}>Show all posts</button>
          )}
        </EmptyState>
      )}

      {!loading && !error && shown.length > 0 && (
        <div className="grid">
          {shown.map((b, i) => (
            <BlogCard key={b.id} blog={b} index={i} />
          ))}
        </div>
      )}
    </>
  );
}