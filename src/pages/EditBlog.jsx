import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { getBlog, updateBlog, errorMessage } from "../api/blogApi";
import BlogForm from "../components/BlogForm";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [values, setValues] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getBlog(id)
      .then(setValues)
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (data) => {
    setSubmitting(true);
    setError("");
    try {
      await updateBlog(id, data);
      navigate(`/blog/${id}`);
    } catch (err) {
      setError(errorMessage(err));
      setSubmitting(false);
    }
  };

  if (loading) return <Loader label="Loading post" />;
  if (!values) return <ErrorMessage message={error} />;

  return (
    <section className="narrow">
      <h1>Edit post</h1>
      {error && <ErrorMessage message={error} />}
      <BlogForm
        values={values}
        setValues={setValues}
        onSubmit={handleSubmit}
        submitting={submitting}
        submitLabel="Save changes"
      >
        <Link className="btn ghost" to={`/blog/${id}`}>Cancel</Link>
      </BlogForm>
    </section>
  );
}