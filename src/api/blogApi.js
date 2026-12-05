import axios from "axios";

const api = axios.create({
  baseURL: "https://blog-api-e0zu.onrender.com",
  timeout: 60000,
});

export const getBlogs = (q = "") =>
  api
    .get("/blogs", {
      params: { _sort: "createdAt", _order: "desc", ...(q ? { q } : {}) },
    })
    .then((r) => r.data);

export const getBlog = (id) => api.get(`/blogs/${id}`).then((r) => r.data);

export const createBlog = (data) =>
  api
    .post("/blogs", { ...data, createdAt: new Date().toISOString() })
    .then((r) => r.data);

export const updateBlog = (id, data) =>
  api
    .patch(`/blogs/${id}`, { ...data, updatedAt: new Date().toISOString() })
    .then((r) => r.data);

export const deleteBlog = (id) => api.delete(`/blogs/${id}`);

export function errorMessage(err) {
  if (!err.response)
    return "Can't reach the server. Start it with: npm run server";
  if (err.response.status === 404) return "This post doesn't exist (anymore).";
  return `The server returned an error (${err.response.status}). Try again.`;
}