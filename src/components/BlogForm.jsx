import { useState, useEffect, useRef } from "react";
import { MAX_WORDS, CATEGORIES, countWords, getVideo } from "../utils/helpers";

const KNOWN = CATEGORIES.filter((c) => c !== "Other");

export default function BlogForm({ values, setValues, onSubmit, submitting, submitLabel, children }) {
  const [errors, setErrors] = useState({});
  // "Other" mode: the person types their own category
  const [otherMode, setOtherMode] = useState(!KNOWN.includes(values.category));
  const otherRef = useRef(null);

  // If the category is reset to a listed one (e.g. "Clear draft"), leave Other mode
  useEffect(() => {
    if (KNOWN.includes(values.category)) setOtherMode(false);
  }, [values.category]);

  const words = countWords(values.content);
  const pct = Math.min(100, (words / MAX_WORDS) * 100);

  const set = (key) => (e) => setValues({ ...values, [key]: e.target.value });

  const handleCategory = (e) => {
    const v = e.target.value;
    if (v === "Other") {
      setOtherMode(true);
      setValues({ ...values, category: "" });
      setTimeout(() => otherRef.current && otherRef.current.focus(), 0);
    } else {
      setOtherMode(false);
      setValues({ ...values, category: v });
    }
  };

  // Blocks typing/pasting past the word limit
  const setContent = (e) => {
    const v = e.target.value;
    if (countWords(v) > MAX_WORDS && v.length > values.content.length) return;
    setValues({ ...values, content: v });
  };

  const validate = () => {
    const er = {};
    if (!values.title.trim()) er.title = "Add a title.";
    if (!values.author.trim()) er.author = "Add your name.";
    if (!values.category.trim()) er.category = "Type a category name.";
    if (!values.content.trim()) er.content = "Write something first.";
    if (words > MAX_WORDS) er.content = `Keep it under ${MAX_WORDS} words.`;
    if (values.imageUrl && !/^https?:\/\//i.test(values.imageUrl))
      er.imageUrl = "Use a full link starting with http or https.";
    if (values.videoUrl && !getVideo(values.videoUrl))
      er.videoUrl = "Use a YouTube link or a direct .mp4 / .webm link.";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...values,
      title: values.title.trim(),
      author: values.author.trim(),
      category: values.category.trim(),
      content: values.content.trim(),
      imageUrl: values.imageUrl.trim(),
      videoUrl: values.videoUrl.trim(),
    });
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label>
        Title
        <input value={values.title} onChange={set("title")} placeholder="Give your post a clear title" />
        {errors.title && <span className="err">{errors.title}</span>}
      </label>

      <div className="grid2">
        <label>
          Author
          <input value={values.author} onChange={set("author")} placeholder="Your name" />
          {errors.author && <span className="err">{errors.author}</span>}
        </label>

        <label>
          Category
          <select value={otherMode ? "Other" : values.category} onChange={handleCategory}>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          {otherMode && (
            <input
              ref={otherRef}
              className="other-input"
              value={values.category}
              onChange={set("category")}
              placeholder="Type your category"
              maxLength={24}
            />
          )}
          {errors.category && <span className="err">{errors.category}</span>}
        </label>
      </div>

      <label>
        Cover image link (optional)
        <input value={values.imageUrl} onChange={set("imageUrl")} placeholder="https://..." />
        {errors.imageUrl && <span className="err">{errors.imageUrl}</span>}
      </label>
      {/^https?:\/\//i.test(values.imageUrl) && (
        <img
          className="preview"
          src={values.imageUrl}
          alt="Cover preview"
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
      )}

      <label>
        Video link (optional)
        <input value={values.videoUrl} onChange={set("videoUrl")} placeholder="YouTube link or .mp4 link" />
        {errors.videoUrl && <span className="err">{errors.videoUrl}</span>}
      </label>

      <label>
        Content
        <textarea
          rows="12"
          value={values.content}
          onChange={setContent}
          placeholder="Start writing. Press Enter for a new paragraph."
        />
        {errors.content && <span className="err">{errors.content}</span>}
      </label>

      <div className="counter" aria-live="polite">
        <div className="bar">
          <span style={{ width: `${pct}%` }} className={pct > 90 ? "warn" : ""} />
        </div>
        <small className="muted">
          {words} / {MAX_WORDS} words
        </small>
      </div>

      <div className="row">
        <button className="btn" type="submit" disabled={submitting || words > MAX_WORDS}>
          {submitting ? "Saving..." : submitLabel}
        </button>
        {children}
      </div>
    </form>
  );
}