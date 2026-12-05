import { NavLink, Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Navbar() {
  const { theme, toggleTheme } = useApp();
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="logo">Inkwell</Link>
        <nav className="nav">
          <NavLink to="/" end>Posts</NavLink>
          <NavLink to="/add">Write</NavLink>
          <button
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </nav>
      </div>
    </header>
  );
}