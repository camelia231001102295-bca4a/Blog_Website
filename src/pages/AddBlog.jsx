import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { createBlog, errorMessage } from "../api/blogApi";
import useLocalStorage from "../hooks/useLocalStorage";
import { EMPTY_FORM } from "../utils/helpers";
import BlogForm from "../components/BlogForm";
import ErrorMessage from "../components/ErrorMessage";

export default function AddBlog() {
  const navigate = useNavigate();
  const location = useLocation();
  // Draft is saved in localStorage as you type
  const [draft, setDraft] = useLocalStorage("inkwell-draft", EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Go to the previous page; if the page was opened directly, go home
  const goBack = () => {
    if (location.key !== "default") navigate(-1);
    else navigate("/");
  };

  const handleSubmit = async (data) => {
    setSubmitting(true);
    setError("");
    try {
      const created = await createBlog(data);
      setDraft(EMPTY_FORM);
      navigate(`/blog/${created.id}`);
    } catch (err) {
      setError(errorMessage(err));
      setSubmitting(false);
    }
  };

  return (
    <section className="narrow">
      <div style={{ marginBottom: "1rem" }}>
        <button type="button" className="btn ghost" onClick={goBack}>
          ← Back
        </button>
      </div>

      <h1>Write a post</h1>
      <p className="muted">Your draft is saved on this device as you type.</p>
      {error && <ErrorMessage message={error} />}
      <BlogForm
        values={draft}
        setValues={setDraft}
        onSubmit={handleSubmit}
        submitting={submitting}
        submitLabel="Publish"
      >
        <button type="button" className="btn ghost" onClick={() => setDraft(EMPTY_FORM)}>
          Clear draft
        </button>
      </BlogForm>
    </section>
  );
}