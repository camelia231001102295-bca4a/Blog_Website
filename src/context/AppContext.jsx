import { createContext, useContext, useEffect } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export function AppProvider({ children }) {
  const [theme, setTheme] = useLocalStorage("inkwell-theme", "light");
  const [bookmarks, setBookmarks] = useLocalStorage("inkwell-bookmarks", []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));
  const toggleBookmark = (id) =>
    setBookmarks((b) => (b.includes(id) ? b.filter((x) => x !== id) : [...b, id]));

  return (
    <Ctx.Provider value={{ theme, toggleTheme, bookmarks, toggleBookmark }}>
      {children}
    </Ctx.Provider>
  );
}