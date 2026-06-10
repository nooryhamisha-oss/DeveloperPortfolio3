import { createContext, useState } from "react";

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (project) => {
    setFavorites((prev) =>
      prev.find((p) => p.id === project.id)
        ? prev.filter((p) => p.id !== project.id)
        : [...prev, project]
    );
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <AppContext.Provider value={{ theme, toggleTheme, favorites, toggleFavorite }}>
      {children}
    </AppContext.Provider>
  );
}