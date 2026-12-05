import { Routes, Route, Link, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import EmptyState from "./components/EmptyState";
import Home from "./pages/Home";
import AddBlog from "./pages/AddBlog";
import EditBlog from "./pages/EditBlog";
import ViewBlog from "./pages/ViewBlog";
import usePointerFx from "./hooks/usePointerFx";

export default function App() {
  const location = useLocation();
  usePointerFx();

  return (
    <div className="app">
      <Navbar />
      <main key={location.pathname} className="page container">
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddBlog />} />
          <Route path="/blog/:id" element={<ViewBlog />} />
          <Route path="/edit/:id" element={<EditBlog />} />
          <Route
            path="*"
            element={
              <EmptyState title="Page not found" text="That link doesn't lead anywhere.">
                <Link className="btn" to="/">Back to all posts</Link>
              </EmptyState>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}